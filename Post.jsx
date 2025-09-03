import { useEffect, useState } from "react"

function Post(){
  const[users,setUsers]= useState([])
  const[post,setPost] = useState([])
  const[error,setError] = useState(null)

  useEffect(()=>{
    fetch("http://localhost:3000/users")
    .then((response)=>{
      if(!response.ok){
        throw Error("Page Not found")
      }
      return response.json()
    })
    .then((data)=>{
      setUsers(data)
    })
    .catch((error)=>{
      setError(error.message)
    })

    fetch("http://localhost:3000/posts")
    .then((response)=>{
     return response.json()
    })
    .then((data)=>{
      setPost(data)
    })
    .catch((error)=>{
      setError(error.message)
    })

  },[])


  return(
    <div className="Container">
        {users.length>0? (
          users.map((user)=>{
            const equalUser = post.filter((posts)=>posts.user_id == user.id)
            return(  
           <div className="user" key={user.id}>
               <div className="user-profile">
                  <img className="user-image" src={user.profile_picture} alt="profile Photo"/>
                  <p className="user-name">{user.full_name}</p>
               </div>

               {equalUser.length>0 ? (
                equalUser.map((post)=>{
                  return(
                    <div className="post-content" key={post.id}>
                      <img className="post-image" src={post.image_url} alt="post Image"/>
                      <div className="post-operation">
                          <img src="src\assets\Like.png" alt="Like"/>
                          <img src="src\assets\Comments.png" alt="Comments"/>
                          <img src="src\assets\Send.png" alt="Send"/>
                      </div>
                        <div>
                          <h5>{post.caption}</h5>
                          <b>Likes : {post.likes}</b>
                          <p>{new Date(post.timestamp).toLocaleString()}</p>
                        </div>
                    </div>
                  )
                })
               ):
               (<p> Post not Available</p>)}
           </div>
            )
          })
          
        ):(<p>{error}</p>)}
    </div>
  )
}

export default Post

// npx json-server --watch data/dummyData.json --port 3000 --static ./data