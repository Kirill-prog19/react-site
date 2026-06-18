import Button from '../button/Button';
import styles from './dropdownmenu.module.css'
import { useState } from 'react'

const DropdownMenu = (props) => {

    const {
        flag,
    } = props

    const [isOpenMan, setIsOpenMan] = useState(false);
    const [isOpenWoman, setIsOpenWoman] = useState(false);

    return (
        <section className={flag ? styles.sectionVisible : styles.displayNone}>
            <div>
                <ul>
                    <li><button onClick={() => setIsOpenMan(!isOpenMan)}><p className={styles.genderButtonText}>for man</p></button>
                        <ul className={isOpenMan ? styles.mansCategories : styles.displayNone}>
                            <li>
                                <Button
                                    address='/mansJackets'
                                    text='jackets'
                                />
                            </li>
                            <li>
                                <Button
                                    address='/mansShoes'
                                    text='shoes'
                                />
                            </li>
                            <li>
                                <Button
                                    address='/mansBags'
                                    text='bags'
                                />
                            </li>
                            <li>
                                <Button
                                    address='/mansPants'
                                    text='pants'
                                />
                            </li>
                            
                        </ul>
                    </li>
                    <li ><button onClick={() => setIsOpenWoman(!isOpenWoman)}><p className={styles.genderButtonText}>for woman</p></button>
                        <ul className={isOpenWoman ? styles.womansCategories : styles.displayNone}>
                            <li>
                                <Button
                                    address='/womansJackets'
                                    text='jackets'
                                />
                            </li>
                            <li>
                                <Button
                                    address='/womansShoes'
                                    text='shoes'
                                />
                            </li>
                            <li>
                                <Button
                                    address='/womansBags'
                                    text='bags'
                                />
                            </li>
                            <li>
                                <Button
                                    address='/womansPants'
                                    text='pants'
                                />
                            </li>
                        </ul>
                    </li>
                </ul>
            </div>
        </section>
    )
}

export default DropdownMenu