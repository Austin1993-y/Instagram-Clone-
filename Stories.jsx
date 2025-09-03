import { useEffect } from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom";

function Stories(){

    const Navigate = useNavigate()

    const [stories,setStories] = useState([])

    let tot = 0

    useEffect(()=>{
        fetch("http://localhost:3000/Stories")
        .then((response)=>{
            return response.json()
        })
        .then((data)=>{
            setStories(data)
        })
        .catch((error)=>{
            console.log(error.message)
        })
    },[])
    return(
        <div className="story-container"> 
        <div style={{display:"none"}}>
             {tot = stories.length}
        </div>
          
           {stories.length>0? (
              stories.map((story)=>{
                return(
                    <div className="story-content" key={story.id} onClick={()=>{Navigate(`/stories/${story.id}/${tot}`)}}>
                         <img className=" story-dp" src={story.profile_picture} alt="story dp"/>
                         <p className="story-uname">{story.username}</p>
                    </div>
                )
              })
           ):(
              <p>Unable to display</p>
           )}
        </div>
    )
}

export default Stories