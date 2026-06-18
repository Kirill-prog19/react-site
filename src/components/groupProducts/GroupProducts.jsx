import Button from '../button/Button'
import styles from './groupproducts.module.css'

import { useContext } from 'react'
import { ManContext } from '../../pages/man/Man'



const GroupProducts = (props) => {

    const context = useContext(ManContext)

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

export default GroupProducts