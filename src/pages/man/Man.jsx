import GroupProducts from "../../components/groupProducts/GroupProducts"
import styles from './man.module.css'
import { createContext, useEffect, useState } from 'react'
export const ManContext = createContext()

const Man = () => {

    const [categoriesButtons, setCategoriesButtons] = useState([])
    const [categories, setCategories] = useState([])

    useEffect(() => {
        Promise.all([
            fetch('/mansCategories.json').then(res => res.json()),
            fetch('/mansCategoriesButtons.json').then(res => res.json())
        ])
        .then(([categoriesData, categoriesButtonsData]) => {
            setCategories(categoriesData);
            setCategoriesButtons(categoriesButtonsData);
        })
        
    }, [])

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <ManContext.Provider value={{
                    position: 'absolute',
                    width: 200,
                    left: 150,
                    bottom: 50,
                    height: 50,
                    borderRadius: 10,
                    color: '#ffffff',
                    fontSize: 20,
                }}>
                    {categories.map((categoria, index) => (
                            <GroupProducts
                                img={categoria.src}

                                address={categoriesButtons[index]?.address}
                                
                                backgroundColor={categoriesButtons[index]?.backgroundColor}
                                
                                text={categoriesButtons[index]?.text}

                            />
                        ))
                        
                    }

                </ManContext.Provider>
            </div>
            
        </section>
        
    )
}

export default Man