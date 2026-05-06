import { useEffect, useState } from 'react'
import JokesCard from './components/JokesCard.jsx'

function App() {

  const [jokes, setJokes] = useState({})

  async function fetchJokes() {
    const randomNumber = Math.floor(Math.random() * 1450 + 1)
    const response = await fetch(`https://api.freeapi.app/api/v1/public/randomjokes/${randomNumber}`);
    const data = await response.json()
    console.log("function called")
    setJokes(data.data)
  }

  useEffect(() => {
    console.log("useEffect Called")
    fetchJokes()
  }, [])

  return (
    <JokesCard jokes={jokes} fetchJokes={fetchJokes} />
  );
}

export default App
