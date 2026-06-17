import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [message, setmessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/message")
    .then(res => res.json())
    .then(data => setmessage(data.message))
    .catch(err => {
      console.log("error in app.jsx: ",err.message);
    })
  },[]);

  return (
    <>
     <h1>Welcome to ChaiAurDeployment</h1>
     <h2>Message from backend : {message}</h2>
    </>
  )
}

export default App
