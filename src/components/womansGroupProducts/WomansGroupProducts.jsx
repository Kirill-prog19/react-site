import Button from '../button/Button'
import styles from './womansgroupproducts.module.css'

import { useContext } from 'react'
import { WomansContext } from '../../pages/woman/Woman'



const WomanGroupProducts = (props) => {

    const context = useContext(WomansContext)

    const {
        address,
        img, 
        text,
        backgroundColor,
    } = props
    return (
        <div className={styles.group}>
            
            <img className={styles.image} src={img} alt=""/>
            <Button
                address={address}
                position={context.position}
                left={context.left}
                bottom={context.bottom}
                width={context.width}
                height={context.height}
                backgroundColor={backgroundColor}
                text={text}
                color={context.color}
                borderRadius={context.borderRadius}
                fontSize={context.fontSize}
            />
        </div>
    )
}

export default WomanGroupProducts