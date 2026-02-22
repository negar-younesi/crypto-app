import React from 'react'

function Layout({children}) {
  return (
    <>
    <header>Crypto App</header>
    {children}
    <footer>Developed by negar younesi</footer>
    </>
  )
}

export default Layout