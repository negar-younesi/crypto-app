import React, { useState } from 'react'
import styles from './Chart.module.css'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { convertData } from '../../helpers/convertData'

function Chart({ chart, setChart }) {
  const [type, setType] = useState("prices")
  
  if (!chart || !chart.coin) {
    return null
  }
  
  // Debug: Log chart data
  console.log("Chart data:", chart);
  console.log("Chart type:", type);
  console.log("Converted data:", convertData(chart, type));
  
  const typeHandeler=(event)=>{
    if(event.target.tagName==="BUTTON"){
      const type=event.target.innerText.toLowerCase().replace(" ","_")
      setType(type)
    }
  }
  return (
    <>
      <div className={styles.container}>
        <span className={styles.cross} onClick={() => setChart(null)}>X</span>
        <div className={styles.chart}>
          <div className={styles.name}>
            <img src={chart.coin.image}/>
            <p>{chart.coin.name}</p>
          </div>
          <div className={styles.graph}>
            
              <ResponsiveContainer width="100%" height="100%">
                <LineChart width={400} height={400} data={convertData(chart, type) || []}>
                  <Line type='monotone' dataKey={type} stroke="#3874ff" strokeWidth="2px"/>
                  <CartesianGrid stroke="#404042" />
                  <YAxis data={type} domain={["auto","auto"]}/>
                  <XAxis data="date" hide />
                  <Legend />
                  <Tooltip />
                </LineChart>
              </ResponsiveContainer>
          </div>
          <div className={styles.types} onClick={typeHandeler}>
            <button className={type=="prices" ? styles.selected : null}>Prices</button>
            <button className={type=="market_caps" ? styles.selected : null}>Market Caps</button>
            <button className={type=="total_volumes" ? styles.selected : null}>Total Volumes</button>
          </div>
          <div className={styles.details}>
            <div>
              <p>Prices:</p>
              <span>${chart.coin.current_price}</span>
            </div>
            <div>
              <p>ATH:</p>
              <span>${chart.coin.ath}</span>
            </div><div>
              <p>Market Cap:</p>
              <span>${chart.coin.market_cap}</span>
            </div>

          </div>
        </div>
      </div>


    </>
  )
}

export default Chart