import styles from './cardTest.module.css'
import ButtonTest from '../button/ButtonTest'

const CardTest = (props) => {
    const {
        src,
        widthImg,
        heightImg,

        text,

        price,

    } = props;
    return (
        <div className={styles.container} >

            <img src={src} width={widthImg} height={heightImg}/>

            <ButtonTest
                text={text}
            />
            <p>{price}</p>
        </div>
    )
}

export default CardTest