import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"

function Suggestion(){

    const [suggestions,setSuggestions] = useState([])

    useEffect(()=>{
        fetch("http://localhost:3000/suggestion")
        .then((response)=>{
            if(!response.ok){
              throw Error("Page Not found")
            }
            return response.json()
          })
          .then((data)=>{
            setSuggestions(data)
          })
          .catch((error)=>{
            console.log(error.message)
          })
    },[])

    const handleFollow = async(id,username,profile_picture)=>{
        axios.post("http://localhost:3000/Followers",{"id":id,"username":username,"profile_picture":profile_picture})
        .then (alert ("followed"))
        .catch (err=>console.log(err.message))
      }

    return(
        <div className="suggestion">
            <div className="sug-myaccount">
            <img src="src\assets\Profile.png" alt="DP"/>
            <h5>Dummy_Account</h5>
            <h4>Switch</h4>
            </div>
            
            <div className="sug-see">
            <h3>Suggestion</h3> 
            <h4>See more</h4>
            </div>

            {suggestions.length>0? (
                suggestions.map((suggestion)=>{
                    return(
                        <div className="sug-profile" key={suggestion.id}>
                            <img src={suggestion.profile_picture} alt="DP"/>
                            <div className="name-follow">
                            <h5>{suggestion.username}</h5>
                            <h4 onClick={()=>{handleFollow(suggestion.id,suggestion.username,suggestion.profile_picture)}}>follow</h4>
                            </div>
                        </div>
                    )
                })
               
            ):(<p>Fail to fetch</p>)}
        </div>
       
    )
}

export  default Suggestion