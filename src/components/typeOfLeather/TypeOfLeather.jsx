import styles from './typeofleather.module.css'

import white from '../../img/whiteLeather.jpg'
import green from '../../img/greenLeather.jpg'
import orange from '../../img/orangeLeather.jpg'
import black from '../../img/blackLeather.jpg'

const TypeOfLeather = () => {
    return (
        <section className={styles.typeofleatherContainer}>
            <h2>Types of leather</h2>
            <div className={styles.leatherPictures}>
                <img src={green}/>
                <img src={white}/>
                <img src={orange}/>
                <img src={black}/>
            </div>
        </section>
    )
}

export default TypeOfLeather