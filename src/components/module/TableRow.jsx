import React from 'react'
import chartUp from '../../assets/chart-up.svg'
import chartdown from '../../assets/chart-down.svg'
import styles from './TableRow.module.css'
import { marketChart, headers } from '../../services/cryptoApi'
function TableRow({coin,chart,setChart}) {
      const{
        id,
        image,
        symbol,
        name,
        current_price,
        price_change_percentage_24h: price_change,
        market_cap,
        total_volume
    } =coin;
          const chartHandeler = async () => {
            try {
              const res = await fetch(marketChart(id), { headers })
              const json = await res.json()
              setChart({...json,coin: {...coin}})  
            } catch (error) {
              console.error("Error fetching chart data:", error)
              setChart(null)
            }
          }
  
    return (
        <>
            <tr>
                <td>

                    <div className={styles.symbol} onClick={chartHandeler}>
                        <img src={image} />
                        <span>{symbol.toUpperCase()}</span>

                    </div>
                </td>
                <td>
                    <span>{name}</span>
                </td>
                <td>
                    <span>${current_price.toLocaleString()}</span>
                </td>
                <td className={price_change > 0 ? styles.success : styles.error}>{price_change.toFixed(2)}%</td>
                <td>{total_volume.toFixed(2)}</td>
                <td><img src={price_change.toFixed(2) > 0 ? chartUp : chartdown} /></td>

            </tr>
        </>

    )
}


export default TableRow