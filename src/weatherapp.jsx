import './weatherapp.css'
import React, { useEffect, useState } from 'react'
import clear_icon  from './assets/clear.png'
import { FaSearch } from "react-icons/fa";
import { WiWindBeaufort0 } from "react-icons/wi";
import { WiTime4 } from "react-icons/wi";
import { WiWindy } from "react-icons/wi";
import { WiStars } from "react-icons/wi";
import { WiSmallCraftAdvisory } from "react-icons/wi";
import { WiThermometerExterior } from "react-icons/wi";





import { WiStrongWind } from "react-icons/wi";
import getWeather from './api';
import dateFormat from 'dateformat';



const Weatherapp = () => {
 
const [city,setCity] =useState("");
const [weather,setWeather]=useState({

})


const getWeatherbyCity= async()=>{
    const weatherData= await getWeather(city) ;
    setWeather(weatherData);
    setCity("");
}

const rederDate=()=>{
    let now =new Date();
    return dateFormat(now,"dddd, mmmm dS ,h: MM TT")
}
 
    return (
    <div className='container card-app text-center'>
        <h1>Weather App</h1>
        <div className="serach-bar">
            <div className="row">
                <div className="col-10">
                    <input type="text" 
                    value={city}
                    onChange={(e)=>setCity(e.target.value)}
                    className='form-control'
                    placeholder='ENTER CITY NAME' 
                    
                    />
                </div>
                <div className="col-2">
                <button 
                onClick={()=>getWeatherbyCity()}
                className='btn btn-light w-100'
                title="search"
                ><FaSearch /></button>
                </div>
            </div>
        </div>
        
        

        {weather && weather.weather && 
        
        <div className='content'>
            
            <div className="main-w text-center">
            <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="" />
            <h3>{weather.weather[0].description}</h3>
         <p className='temp'>{weather.main.temp} °C</p>
         <p>feels like {weather.main.feels_like} °C</p>
             </div>
          <div className='location'>
            <h1> {weather.name}<span>({weather.sys.country})</span></h1>
             </div>
        
           <p className='text-center'> <span><WiTime4 /></span> {rederDate()}</p>
            <div className="row ">
                <div className="col">
                <span className='w-icons'><WiWindy /></span>
                <span>humidity {weather.main.humidity} %</span>
                </div>
                <div className="col">
                <span className='w-icons'><WiStrongWind /></span>
                <span>wind speed{weather.wind.speed} </span>
                {/* <WiWindBeaufort0 /> */}
                </div>
                <div className="col">
                <span className='w-icons'><WiWindBeaufort0 /></span>
                <span> wind deg {weather.wind.deg}</span>
                {/* <WiWindBeaufort0 /> */}
                </div>
            </div>
            <div className="row">
                <div className="col">
                <span className='w-icons'><WiStars /></span>
                <span>visibility {weather.visibility} Km</span>
                </div>
                <div className="col">
                <span className='w-icons'><WiSmallCraftAdvisory /></span>
                <span>pressure {weather.main.pressure} mb</span>
                </div>
                <div className="col">
                <span className='w-icons'><WiThermometerExterior /></span>
                <span>min temp: {weather.main.temp_min} °C</span>
                </div>
                
            </div>
        </div>

         }
        {
            !weather.weather && <div className="content">
            <p className='error-msg'>no data-found</p>
        </div>
        }
        {/* <p className='w-data'>  weather - data <br /> {JSON.stringify(weather)}</p> */}
    </div>
  )
}

export default Weatherapp