import React from 'react'
import {RotatingLines} from 'react-loader-spinner' 
import TableRow from './TableRow'
import styles from './TableCoin.module.css'
function TableCoin({ coins,isLoader,chart,setChart}) {
   
    return (
        <>
        <div className={styles.container}>
       {isLoader ? 
       <RotatingLines strokeColor="#3874ff" strokeWidth='2' animationDuration="0.75"/>
       :(<table className={styles.table}>
                <thead>
                    <tr>
                        <th>Coin</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>24h</th>
                        <th>Total valume</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                  {coins.map(coin=>(
                    <TableRow key={coin.id} coin={coin} chart={chart} setChart={setChart} />
                  ))}
                </tbody>
            </table>)}
            </div>
        </>
    )
}

export default TableCoin