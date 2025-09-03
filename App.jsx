import Menu from "./Menu"
import Feed from "./Feed"
import Suggestion from "./Suggestion"


function App() {
  return (
    <div className="instagram">
     <div className="menu"><Menu/></div> 
      <div className="feed"><Feed/></div>
      <div className="suggestion"><Suggestion/></div>
    </div>
  )
}

export default App
