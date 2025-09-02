//rfce
import wow from './wow.jsx'
import { footer } from './footer.jsx'

function App() { //ฃื่อต้องขึ้นต้นด้วยตัวใหญ่
  return (
    // react fragment <> .... </> หรือ <div> .... </div>
    <>
      <wow />
      <Hi />
      <h1>Hello React</h1>
      <h1>Hello React</h1>
      <h1>Hello React</h1>
      <Hi />
      <wow />
      <footer />
    </>
  )
}

function Hi() {
  return(
    <>
    <h1>Hi Hi Hi</h1>
    </>
  )
}

export default App