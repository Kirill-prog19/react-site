import CardOfProduct from '../../components/cardOfProduct/CardOfProduct'
import Heart from '../../components/profileIcon/Heart'
import styles from './jackets.module.css'

import { useState, useEffect } from 'react'




const Jackets = (props) => {

    const {
        jsonFile,
    } = props

    const [cards, setCards] = useState([])

    useEffect(() => {
        fetch(jsonFile)
            .then(arrJson => arrJson.json())
            .then(arr => setCards(arr))
    })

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

export default Jackets