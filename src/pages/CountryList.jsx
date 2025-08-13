import React, { useEffect, useState } from 'react'
import Loading from "../components/Loading";
import { Link } from 'react-router-dom';

const CountryList = () => {
  
  const[isLoading, setIsLoading] = useState(true);
  const [countryDatas, setCountryDatas] = useState([]);

  useEffect(() => {
    fetch("/api/v3.1/all?fields=name,capital,flags")
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setCountryDatas(data)
      }).finally(()=>{
        setIsLoading(false);
      })

  }, []);

  if(isLoading){
    return (<Loading/>)
  }

  return (
    <div className='p-5'>
      <h1 className="text-3xl font-bold mb-4" >Countries</h1>
      <div className="card-contianer grid grid-cols-4 gap-6">

        {countryDatas.map((country) => {
          return (
            <Link to={`/country/${country.name.common}`} className="p-2 md:p-5 rounded-xl border shadow-md mt-4">
              <img className='w-full h-32 object-contain ' src={country.flags.svg}   alt="" />
              <h2 className='text-center font-bold text-xs md:text-xl'>{country.name.common}</h2>
            </Link>
          )
        })}


      </div>
    </div>
  )
}

export default CountryList
