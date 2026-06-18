import styles from './aboutcompany.module.css'
import about from '../../img/AboutUs/AboutUs1.webp'

const AboutCompany = () => {
    return (
        <section className={styles.about}>
            <div className={styles.aboutContainer}>
                <div className={styles.aboutText}>
                    <h2>About us</h2>
                </div>
                
                <img src={about}/>
            </div>
            
        </section>
    )
}

export default AboutCompany