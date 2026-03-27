
import Lottery from './Lottery'

import './App.css'

function App() {
  return (
    <div style={{display: "flex",justifyContent: "center",flexDirection:"column",gap:"20px", alignItems: "center",height: "100vh", width:"100%"}}>
      <Lottery n={3} winningSum={15}/>
      {/* <Form/>
      <CommentForm/> */}
    </div>
  )
}

export default App
