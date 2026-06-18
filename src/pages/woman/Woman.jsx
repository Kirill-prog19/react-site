import WomansGroupProducts from "../../components/womansGroupProducts/WomansGroupProducts"
import styles from './woman.module.css'

import { createContext, useEffect, useState } from 'react'

export const WomansContext = createContext()

const Woman = () => {

    const [categoriesButtons, setCategoriesButtons] = useState([])
    const [categories, setCategories] = useState([])
    
        useEffect(() => {
            Promise.all([
                fetch('/womansCategories.json').then(res => res.json()),
                fetch('/womansCategoriesButtons.json').then(res => res.json())
            ])
            .then(([categoriesData, categoriesButtonsData]) => {
                setCategories(categoriesData);
                setCategoriesButtons(categoriesButtonsData);
            })
            
        }, [])

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <WomansContext.Provider value={{
                    position: 'static',
                    width: 100,
                    height: 30,
                    borderRadius: 10,
                    color: 'white',
                }}>
                {categories.map((categoria, index) => (
                    <WomansGroupProducts
                    img={categoria.src}
                    widthImg={200}
                    heightImg={250}

                    address={categoriesButtons[index]?.address}
                    
                    backgroundColor={categoriesButtons[index]?.backgroundColor}
                    
                    text={categoriesButtons[index]?.text}
                />
                ))
                }
                </WomansContext.Provider>
                {/* <GroupProducts
                    img='/mansJacket.jpeg'
                    widthImg={200}
                    heightImg={250}

                    address='/jackets'
                    position='static'
                    width={100}
                    height={30}
                    backgroundColor='blue'
                    borderRadius={10}
                    color='white'
                    text='jacket'
                />
                <GroupProducts
                    img='/mansJacket.jpeg'
                    widthImg={200}
                    heightImg={250}

                    address='/jackets'
                    position='static'
                    width={100}
                    height={30}
                    backgroundColor='blue'
                    borderRadius={10}
                    color='white'
                    text='jacket'
                />
                <GroupProducts
                    img='/mansJacket.jpeg'
                    widthImg={200}
                    heightImg={250}

                    address='/jackets'
                    position='static'
                    width={100}
                    height={30}
                    backgroundColor='blue'
                    borderRadius={10}
                    color='white'
                    text='jacket'
                /> */}
            </div>
            
        </section>
    )
}

export default Woman