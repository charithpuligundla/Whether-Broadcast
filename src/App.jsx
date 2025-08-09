import { useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(null);
  const [city, setcity] = useState("");

  function handleClick() {
    if (city == "") {
      setData(null);
      return;
    }
    fetch(`https://api.weatherapi.com/v1/current.json?key=105db0ee646b49c8a3653940251606&q=${city}`)
      .then(response => response.json())
      .then(data => {
        setData({
          desc: data.current.condition.text,
          tempc: data.current.temp_c,
          humidity: data.current.humidity,
          area: data.location.name,
          country:data.location.country,
          icon:data.current.condition.icon
        });
  
      });
  }

  return (
    <>
      <h1>CURRENT WHETHER</h1>
      <div className='outer-div'>
        <input type="text"
          value={city}
          placeholder='Enter City Name'
          onChange={(e) => setcity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key == "Enter")
              handleClick();
          }}
        ></input>
        <button onClick={handleClick}>search</button>
        {data && (
          <>
            <img src={`https:${data.icon}`} alt="whetherIcon"></img>
        <p className='temp'>Temperature:<span> {data.tempc}</span> °C</p>
        <p className='humidity'>Humidity: <span>{data.humidity}</span> %</p>
            <p className='condition'>Condition: <span>{data.desc}</span></p>
            <p className='area'>Resulted Area Name: <span>{data.area}</span></p>
            <p className='area'>Country Name: <span>{data.country}</span></p>
          </>
        )}
      </div>
    </>
  )
}


export default App
