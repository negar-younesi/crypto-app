import React, { useState, useEffect } from 'react'
import { getCoinList, headers } from '../../services/cryptoApi';
import TableCoin from '../module/TableCoin';
import Pagination from '../module/Pagination';
import Search from '../module/Search';
import Chart from '../module/Chart';


function HomePage() {
  const [coins, setCoins] = useState([])
  const [isLoader, setIsLoader] = useState(true)
  const [page,setPage]=useState(1)
  const [currency,setCurrency]=useState("usd")
  const[chart,setChart]=useState(null)
  useEffect(() => {
    const getData = async () => {
      setIsLoader(true)
      try {
        const res = await fetch(getCoinList(page,currency), { headers })
        const json = await res.json()
        setCoins(json)
      } catch (error) {
        console.error("Error fetching coin list:", error)
        setCoins([])
      } finally {
        setIsLoader(false)
      }
    }
    getData()

  }, [page,currency]);


  return (
    <>
    <Search currency={currency} setCurrency={setCurrency} setCoins={setCoins} setIsLoader={setIsLoader} setPage={setPage}/>
      <TableCoin coins={coins} isLoader={isLoader} chart={chart} setChart={setChart}/>
      <Pagination page={page} setPage={setPage}/>
      {!!chart &&  <Chart chart={chart} setChart={setChart} /> }
   
    </>

  )

}
export default HomePage