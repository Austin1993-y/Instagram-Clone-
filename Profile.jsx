import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"

function Profile (){

    const [profile, setProfile] = useState(null)
    const [followers,setFollowers] = useState([])
    const [followed,setFollowed] = useState(null)
    useEffect(()=>{
        axios.get('http://localhost:3000/profile')
        .then((response)=>{
            setProfile(response.data)
        })
        .catch(err => console.log(err))

        axios.get("http://localhost:3000/Followers")
        .then((response)=>{
            setFollowers(response.data)
        })
        .catch(err => console.log(err))

    },[followed])

    function handleOnChange(event){
        setProfile(prev=>({
            ...prev,[event.target.name] : event.target.value
    })  
        )
    }

    const handleUpdate = async () =>{
        axios.put('http://localhost:3000/profile',profile)
        .then(()=>console.log("updated"))
        .catch(err => console.log(err))
    }

    const handleDelete = async(id)=>{
        axios.delete(`http://localhost:3000/Followers/${id}`)
        .then(alert("unfollowed"))
        .then(setFollowed(!followed))
        .catch(err=>console.log(err.message))
    }

    return(
       <div className="profile-main">
            {profile? (
                <div className="profile-container">
                    <div className="profile-content">
                    <div className="profile-update"> 
                    <img src={profile.profile_pic} alt="Profile_pic"/>
                    <h5>{profile.username}</h5>
                    <input value={profile.username} type="text" name="username" onChange={handleOnChange}/>
                    <input value={profile.profile_pic} type="text" name="profile_pic" onChange={handleOnChange}/>
                    <div>
                    <button onClick={handleUpdate}>Update Profile</button>
                    </div>
                    </div>
                    <div className="profile-options">
                        <h4>posts</h4>
                        <h4>Followers</h4>
                        <h4>Following</h4>
                    </div>
                    </div>
                </div>
             ):(
                <p>Loading,..</p>
             )}
             <div className="profile-followers">
             {
                followers.length>0?(
                    followers.map((follower)=>{
                        return(
                            <div key={follower.id} className="follower">
                            <div className="followers-profile">
                            <img src={follower.profile_picture}/>
                            <h5>{follower.username}</h5>
                            </div>
                            <div className="followers-btn"> 
                                <button onClick={()=>{handleDelete(follower.id)}}>UnFollow</button>
                            </div>
                     </div>
                        )
                   
                    })
                    
                ):(<h5>No Followers</h5>)
             }
             </div>
            
       </div>
    )
}

export default Profile