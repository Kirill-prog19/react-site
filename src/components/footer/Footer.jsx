import styles from './footer.module.css'
import footerImg from '../../img/footerImg.webp'

const Footer = () => {
    return (
        <section className={styles.footer}>
            <img src={footerImg}/>
            <div className={styles.block}></div>
        </section>
    )
}

export default Footer