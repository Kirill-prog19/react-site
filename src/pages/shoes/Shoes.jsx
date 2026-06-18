import CardOfProduct from '../../components/cardOfProduct/CardOfProduct'
import Heart from '../../components/profileIcon/Heart'
import styles from './shoes.module.css'

import { useState, useEffect } from 'react'




const Shoes = () => {

    const [cards, setCards] = useState([])

    useEffect(() => {
        fetch('/mansShoesCards.json')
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

export default Shoes