import React, { useEffect,useState } from 'react'
import { useParams } from 'react-router-dom';
import Loading from '../components/Loading';

const CountryDetails = () => {
  const {name} = useParams()
  const [isLoading, setIsLoading] = useState(true);
  const [countryData, setCountryData] = useState({});

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setCountryData(data[0])
      }).finally(() => {
        setIsLoading(false);
      })

  }, [name]);

    if(isLoading){
    return (<Loading/>)
  }

  return (
    <div className='p-5'>
      <h2 className='text-3xl mb-5 font-bold text-center'>{countryData?.name?.common}</h2>
      <img className=' h-60 mb-5 flex justify-center items-center mx-auto md:h-96 '  src={countryData?.flags?.svg} alt="" />
      <p className='text-center'><b>Capital</b> : {countryData?.capital?.[0]} </p>
      <p className='text-center'><b>Region</b> : {countryData?.region}</p>
      <p className='text-center'><b>Population</b> : {countryData.population} </p>
    </div>
  )
}

export default CountryDetails
