const apiKey='e33f9a54f1f18a548a010526cc70cda5'

// https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}

const getWeather= async (city)=>{
    return await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then((res)=>res.json())
    .then((json)=>{
        return  json 
    } )
}
export default getWeather;