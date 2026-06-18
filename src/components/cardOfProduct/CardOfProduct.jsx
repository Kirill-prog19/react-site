import Button from '../button/Button'
// import Heart from '../profileIcon/Heart'
import styles from './cardofproduct.module.css'
// import img from '/cardJacket.jpeg'

const CardOfProduct = (props) => {
    const {
        img,
        component,
        price,
    } = props
    return (
        <div className={styles.container}>
            {/* <div className={styles.containerInner}> */}
                <img src={img} alt='' className={styles.image} height={250}/>
                
                
                
            {/* </div> */}
            <p className={styles.price}>{price}</p>
            <Button
                    position='absolute'
                    zIndex={100}
                    top={10}
                    right={10}
                    width={30}
                    height={30}
                    backgroundColor='transparent'
                    borderRadius='50%'
                    border='2px solid black'
                    component={component}
                />
            <Button
                    position='absolute'
                    z-index={100}
                    right={20}
                    bottom={20}
                    width={70}
                    height={30}
                    color='white'
                    backgroundColor='rgb(0 0 0 / 0.7)'
                    borderRadius={0}
                    text='add'
                />
        </div>
    )
}

export default CardOfProduct