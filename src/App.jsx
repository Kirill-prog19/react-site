import Home from "./pages/Home"
// import Footer from "./components/footer/Footer"

// import Header from "./components/header/Header"

import { Routes, Route } from 'react-router-dom'

import Info from './pages/Info'
import Location from './pages/Location'
// import Sales from './pages/Sales'
import Layout from "./components/Layout"
import Man from "./pages/man/Man"
import Woman from "./pages/woman/Woman"

import ScrollToTop from "./components/ScrollToTop"
import BasketPage from "./pages/basketPage/BasketPage"
import Validate from "./pages/validate/Validate"
import Profile from "./pages/profile/Profile"
// import Jackets from "./pages/jackets/Jackets"
// import Shoes from "./pages/shoes/Shoes"
// import Bags from "./pages/bags/Bags"
// import Belts from "./pages/belts/Belts"
import PageTest from "./testContextuseEffectuseStateFetch/page/PageTest"
import Registration from "./pages/registration/Registration"
import Products from "./pages/products/Products"



const App = () => {
  return (
    <>
      {/* <Header/>
      <Home/>
      <Footer/> */}
      
      
      <Routes>
        
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path='/info' element={<Info/>}/>
          <Route path='/location' element={<Location/>}/>
          {/* <Route path='/sales' element={<Sales/>}/> */}

          <Route path='/manswear' element={<Man/>}/>
          <Route path='/womanswear' element={<Woman/>}/>
          

          
        </Route>

        <Route path='/validate' element={<Validate/>}/>
        <Route path='/registration' element={<Registration/>}/>
        <Route path='/basketpage' element={<BasketPage/>}/>
        <Route path='/profile' element={<Profile/>}/>

        {/* Mans Products */}
        <Route path='/mansJackets' element={<Products jsonFile='/mansJacketCards.json'/>}/>
        <Route path='/mansShoes' element={<Products jsonFile='/mansShoesCards.json'/>}/>
        <Route path='/mansBags' element={<Products jsonFile='/mansBagsCards.json'/>}/>
        <Route path='/mansPants' element={<Products jsonFile='/mansPantsCards.json'/>}/>

        {/* Womans Products */}
        <Route path='/womansJackets' element={<Products jsonFile='/womansJackets.json'/>}/>
        <Route path='/womansPants' element={<Products jsonFile='/womansPants.json'/>}/>
        <Route path='/womansBags' element={<Products jsonFile='/womansBags.json'/>}/>
        <Route path='/womansShoes' element={<Products jsonFile='/womansShoes.json'/>}/>

        
        <Route path='/PageTest' element={<PageTest/>}/>

        
        
      </Routes>
    
      <ScrollToTop/>
    </>
  )
}

export default App