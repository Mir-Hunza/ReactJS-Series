import React from 'react'
import Styles from './header.module.css'
    
const header = () => {
  return (
    <div className={Styles.header}>
      <h3>Sheriyans</h3>
      <button className={Styles.btn}>Login</button>
    </div>
  )
}

export default header
