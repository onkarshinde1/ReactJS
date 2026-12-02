import React from 'react'
import styles from  './Button.module.css'

const Button = () => {
  return (
      <div className={styles.parent}>
        <h1>hello world</h1>
          <button className={styles.btn}>click me </button>
    </div>
  )
}

export default Button