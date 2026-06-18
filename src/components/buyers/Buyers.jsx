import styles from './buyers.module.css'

import mikhael from '../../img/mik.jpg'
import lebron from '../../img/lebron.webp'
import vincent from '../../img/vincent.jpg'

const Buyers = () => {
    return (
        <section className='buyers'>
            <h2>Clients</h2>
            <div className={styles.container}>
                <img className={styles.container__img} src={mikhael}/>
                <img className={styles.container__img} src={lebron}/>
                <img className={styles.container__img} src={vincent}/>
            </div>
        </section>
    )
}

export default Buyers