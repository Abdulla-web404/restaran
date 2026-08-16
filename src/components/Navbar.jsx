import '../App.css'
const Navbar = () => {
    return (
        <div className='wrap'>

        <div className='logo-wrap'>
            <img className='logo' src="https://cc.oqtepalavash.uz/siteimg/logo.svg"/>
        <ul >
            <li> <a href="Menu">Menu</a></li>
            <li><a href="Aksiyalar">Aksiyalar</a></li>
            <li><a href="Biz Haqimizda">Biz Haqimizda</a></li>
            <li><a href="Manzil">Manzil</a></li>
            <li><a href="Kontaktlar">Kontaktlar</a></li>
            
        {/* <button><a href="Yetkazib berish">Yetkazib berish</a></button> */}
        </ul>
        <div className='icon-wrap'>
            
             <li><a href="Yetkazib berish va olish">Yetkazib berish va olish</a></li>
        </div>
        </div>
        </div>
    )
}

export default Navbar