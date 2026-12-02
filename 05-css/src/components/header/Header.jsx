import React from 'react'
import styles from  './Header.module.css'

const Header = () => {
  return (
    <div>
        <nav className={styles.header}>
            Lorem ipsum dolor sit amet.
            <button className={styles.btn}>click me</button>
        </nav>
    </div>
  )
}

export default Header