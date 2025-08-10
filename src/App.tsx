import axios from "axios"
import { useEffect, useState } from "react"
import "./App.css"

interface userInterface {
  name: string,
  email: string,
  address: {
    city: string
  }
}

const App = () => {

  const [user, setUser] = useState<userInterface[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  useEffect(() => {
    setLoading(true)
    axios.get('https://jsonplaceholder.typicode.com/users')
    .then(res => {
      setLoading(false)
      setUser(res.data)
    })
    .catch(() => {
      setLoading(false)
      setError(true)
    })
  }, [])

  if (loading) return <p>Loading,...</p>
  else if (error) return <p>Something went wrong while fetching</p>
  return (
    <div className="container">
      {
        user.map(ele => (
          <div className="userCard">
            <p>{ele.name}</p>
            <p>{ele.email}</p>
            <p>{ele.address.city}</p>
          </div>
        ))
      }
    </div>
  )
}

export default App