import CardOfProduct from '../../components/cardOfProduct/CardOfProduct'
import Heart from '../../components/profileIcon/Heart'
import styles from './belts.module.css'

import { useState, useEffect } from 'react'




const Belts = () => {

    const [cards, setCards] = useState([])

    useEffect(() => {
        fetch('/mansBeltsCards.json')
            .then(arrJson => arrJson.json())
            .then(arr => setCards(arr))
    }, [])

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {cards.map(card =>(
                    <CardOfProduct component={<Heart
                        width={20}
                        height={20}
                        />}
                        img={card.src}
                    />
                ))}
                
            </div>
        </section>
    )
}

export default Belts