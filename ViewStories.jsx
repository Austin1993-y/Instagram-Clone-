import { useNavigate, useParams } from "react-router-dom"
import { useState, useEffect } from "react";

function ViewStories(){
 
      const {id,tot} = useParams()
      const [story,setStory] = useState(null)
      
      const navigate = useNavigate()
        useEffect(()=>{
            fetch(`http://localhost:3000/Stories/${id}`)
            .then((response)=>{
                console.log(response)
                return response.json()
            })
            .then((data)=>{
                setStory(data)
            })
            .catch((error)=>{
                console.log(error.message)
            })
        },[id])

        if(id > tot || id<=0){
            navigate('/')
        }

    return(
        <div className="view-contaier">
           {story ? (
                    <div className="view-content">
                        <img  className="Arrow" src="/src/assets/ArrowLeft.jpg" alt="Left Arrow" onClick={()=>{navigate(`/Stories/${Number(id)-1}/${tot}`)}}/>
                        <img src={story.Story} alt="Story Pic"/>
                        <img  className="Arrow" src="/src/assets/ArrowRight.png" alt="Right Arrow" onClick={()=>{navigate(`/Stories/${Number(id)+1}/${tot}`)}}/>
                    </div>
                    
           ):(
           <p>No Stories</p>)}
        </div>
    )
}

export default ViewStories