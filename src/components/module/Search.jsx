import React, { useEffect, useState } from 'react';
import { searchCoins, headers, getCoinList } from '../../services/cryptoApi';
import {RotatingLines} from 'react-loader-spinner' 
import styles from './Search.module.css'
function Search({ currency, setCurrency, setCoins, setIsLoader, setPage }) {
  const [text, setText] = useState('');
  const [searchResults, setSearchResults] = useState([]);
const[searchLoader,setSearchLoader]=useState(true)
  useEffect(() => {
    if (!text) {
      setSearchResults([]);
      setSearchLoader(false)
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch(searchCoins(text), { headers });
        const json = await res.json();
        setSearchLoader(false)
        setSearchResults(json.coins || []);
      } catch (err) {
        console.error("Error fetching coins:", err);
        setSearchResults([]); 
      }
    };
    setSearchLoader(true)
    fetchData();
  }, [text]);

  const handleCoinClick = async (coinId) => {
    try {
      setIsLoader(true);
      // Get detailed coin data by ID
      const res = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`, { headers });
      const coinData = await res.json();
      
      if (coinData) {
        // Create a coin object with the required structure
        const fullCoinData = {
          id: coinData.id,
          name: coinData.name,
          symbol: coinData.symbol,
          image: coinData.image.large,
          current_price: coinData.market_data.current_price[currency] || 0,
          price_change_percentage_24h: coinData.market_data.price_change_percentage_24h_in_currency[currency] || 0,
          total_volume: coinData.market_data.total_volume[currency] || 0,
          market_cap: coinData.market_data.market_cap[currency] || 0,
          ath: coinData.market_data.ath[currency] || 0
        };
        
        // Replace the entire coins list with just the selected coin
        setCoins([fullCoinData]);
        setPage(1);
      }
      setText('');
      setSearchResults([]);
    } catch (error) {
      console.error("Error loading coin data:", error);
    } finally {
      setIsLoader(false);
    }
  };

  return (
    <>
    <div className={styles.searchBox}>
      <input
        type="text"
        placeholder="Search"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="jpy">JPY</option>
      </select>
      {(!!searchResults.length || searchLoader) && (<div className={styles.searchResult}>
        {searchLoader && <RotatingLines width='50px' height="50px" strokeWidth='2'strokeColor="#3874ff"/>}
        <ul>
          {searchResults.map(coin => (
            <li key={coin.id} onClick={() => handleCoinClick(coin.id)} style={{cursor: 'pointer'}}>
              <img src={coin.thumb} alt={coin.name} />
              <p>{coin.name}</p>
            </li>
          ))}
        </ul>
      </div>)}
      </div>
    </>
  );
}

export default Search;





