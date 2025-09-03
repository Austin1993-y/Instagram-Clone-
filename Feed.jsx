import Stories from "./Stories"
import Post from "./Post"


function Feed(){

    
    return(
        <div className="feeds">
            <div className="stories"> <Stories/></div>
            <div className="post"> <Post/> </div>
        </div>   
    )
}

export default Feed