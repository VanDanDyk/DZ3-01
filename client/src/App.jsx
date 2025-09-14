import { useState, useEffect } from 'react'
import styles from './App.module.css'
import axios from 'axios'

function App() {
  const [categs, setCategs] = useState()
  const [specs, setSpecs] = useState()

  useEffect(() => {
    axios.get('http://localhost:3000/something')
      .then((res) => setCategs(res.data))
      .catch((err) => console.error(err))
  }, [])

  return (
    <div className={styles['container']}>
      <ul className={styles["categs"]}>
        {categs ? categs.map((el) => (
          <li onClick={() => setSpecs(el.species)} key={el.id} className={styles['categ']}>{el.name}</li>
        )) : null}
      </ul>
      <ul className={styles["specs"]}>
        <li className={styles['specsHead']}>Выбранная категория:</li>
        {specs ? specs.map(el => (<li className={styles['spec']}>
          <span className={styles['specHead']}>{el.specie}</span>
          <span className={styles['specDesc']}>{el.info}</span>
        </li>)) : null }
      </ul>
    </div>
  )
}

export default App