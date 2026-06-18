import styles from './forwho.module.css'
import manImg from '../../img/New folder/manG.jpg'
import womanImg from '../../img/New folder/womanG.jpg'
import Button from '../button/Button'







const ForWho = () => {



    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.left}>
                    <img src={womanImg}/>
                    <Button
                        address='/womanswear'
                        position='absolute'
                        bottom={100}
                        left={50}
                        width={300}
                        height={120}
                        backgroundColor={'var(--button-woman-color)'}
                        padding={0}
                        borderRadius={40}
                        fontFamily='Oxygen-Light'
                        fontWeight={100}
                        fontSize={40}
                        color={'var(--white)'}
                        text='BUY'
                        

                    />
                </div>
                <div className={styles.right}>
                    <img src={manImg}/>
                    <Button
                        address='/manswear'
                        position='absolute'
                        bottom={100}
                        left={50}
                        width={300}
                        height={120}
                        backgroundColor={'var(--button-man-color)'}
                        padding={0}
                        borderRadius={40}
                        fontFamily='Oxygen-Light'
                        fontWeight={100}
                        fontSize={40}
                        color={'var(--white)'}
                        text='BUY'


                    />
                </div>
            </div>
        </section>
    )
}

export default ForWho