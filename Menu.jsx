import { useNavigate } from "react-router-dom"

function Menu(){

    const navigate = useNavigate()
    return(
        <div className="menu-comp">
            <img className= "insta-image" src="src/assets/Instagram.png"/>
            <ul className="unorder-list">
            <li><img src="src/assets/Home.png" alt="Icon 1"/>Home</li> 
                 <li><img src="src/assets/Search.png" alt="Icon 1"/>Search</li>
                 <li><img src="src/assets/Explore.png" alt="Icon 1"/>Explore</li>
                 <li><img src="src/assets/Message.png" alt="Icon 1"/>Message</li>
                 <li><img src="src/assets/notification.png" alt="Icon 1"/>Notification</li>
                 <li><img src="src/assets/Create.png" alt="Icon 1"/>Create</li>
                 <li onClick={()=>{navigate('/profile')}}><img src="src/assets/Profile.png" alt="Icon 1"/>Profile</li>
            </ul>
                <ul className="unorder-menu">
                  <li> <img src="src/assets/Theards.png" alt="Icon 1"/>Theards</li> 
                   <li> <img src="src/assets/Menu.png" alt="Icon 1"/>Menu</li>
                </ul>  
        </div>
    )
}

export default Menu