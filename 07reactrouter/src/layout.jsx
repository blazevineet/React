import {Outlet} from 'react-router-dom'
import Header from './Components/header/Header.jsx' 
import Footer from './Components/footer/Footer.jsx'
export default function Layout() {
    return (
        <div>
            <Header/>
             
                <Outlet/>
            
            <Footer/>
        </div>
    )
}