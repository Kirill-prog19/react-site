import Basket from "../profileIcon/Basket"
import ProfileIcon from "../profileIcon/ProfileIcon"
import Search from "../profileIcon/Search"
import styles from "./header.module.css"


import { Link } from 'react-router-dom'
import Logo from "../logo/Logo"
import Button from "../button/Button"
import { useState } from 'react'
import DropdownMenu from "../dropdownMenu/DropdownMenu"

// import { useForm } from 'react-hoor-form'

// import Info from '../../pages/Info'
// import Location from '../../pages/Location'
// import Sales from '../../pages/Sales'

const Header = () => {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <section className={styles.header}>
            <div className={styles.headerInner}>

                <div className={styles.headerInnerLeft}>
                    <Logo
                        width={100}
                        height={40}
                        color='white'
                    />
                </div>
                
                <nav className={styles.headerNav}>
                    <ul className={styles.navItems}>
                        <li><Link to='/'>home</Link></li>
                        <li><Link to='info'>info</Link></li>
                        <li><Link to='location'>location</Link></li>
                        <li><button onClick={() => setIsOpen(!isOpen)}>products</button></li>
                    </ul>
                </nav>

                <div className={styles.headerInnerRight}>

                    
                    
                    
                        <div className={styles.inputContainer}>
                            <input type="text" placeholder='search...' className={styles.searchInput}/>
                            <Button
                                address='/PageTest'
                                position='absolute'
                                top={0}
                                left={220}
                                width={30}
                                height={30}
                                component={<Search
                                    width={20}
                                    height={20}
                                    color='black'
                                    />}
                            />
                        </div>
                        
                            
                    
                    


                    <Button
                        address='/basketpage'
                        position='static'
                        width={30}
                        height={30}
                        component={<Basket
                            width={30}
                            height={30}
                            color='white'
                            lineWidth={1}
                            />}
                    />

                    <Button
                        address='/validate'
                        position='static'
                        width={30}
                        height={30}
                        component={<ProfileIcon
                            width={24}
                            height={24}
                            color='white'
                            lineWidth={2}
                            />}
                    />
                    {/* <Search
                        width={24}
                        height={24}
                        color='white'
                    /> */}
                    {/* <Basket
                        width={30}
                        height={30}
                        color='white'
                        lineWidth={1}
                    /> */}
                    {/* <ProfileIcon
                        width={24}
                        height={24}
                        color='white'
                        lineWidth={2}
                    /> */}

                </div>
                
            </div>
            <DropdownMenu 
                flag={isOpen}
            />
        </section>
    )
}

export default Header