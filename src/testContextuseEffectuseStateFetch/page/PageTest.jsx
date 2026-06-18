import CardTest from '../card/CardTest';
import styles from './pageTest.module.css'
// import img from '../../img copy/New folder/man.webp'

import { useEffect, useState } from 'react'

// import TestContext from '../TestContext'

import { createContext } from 'react'

export const TestContext = createContext()

const PageTest = () => {

    const [cards, setCards] = useState([]);

    useEffect(() => {
        fetch('/test.json')
            .then(jsonArr => jsonArr.json())
            .then(arr => setCards(arr))
    })




    return (
        <TestContext.Provider value={
            {
                width: 100,
                height: 40,
                color: 'white',
                backgroundColor: 'blue',
            }
        }>
        <div className={styles.pageContainer}>
            <div className={styles.cardsContainer}>
            {cards.map(card => (
                
                    <CardTest
                        src={card.src}
                        widthImg={200}
                        heightImg={250}

                        text={card.text}

                        price={card.price}
                    />
            
                
            ))}
            </div>
        </div>
        </TestContext.Provider>
    )
}

export default PageTest
