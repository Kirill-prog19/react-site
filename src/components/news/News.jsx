import styles from './news.module.css'

import worker from '../../img/newWorker.jpg'
import shoes from '../../img/newShoes.jpg'
import backpack from '../../img/newBackpack.jpg'

const News = () => {
    return (
        <section className={styles.news}>
            <h2>News</h2>
            <div className={styles.newsContainer}>
                <img src={backpack}/>
                <img src={worker}/>
                <img src={shoes}/>
            </div>
            
        </section>
        

    )
}

export default News