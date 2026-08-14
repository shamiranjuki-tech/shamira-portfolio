import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <p>This page doesn't exist.</p>
      <Link to="/">Return home</Link>
    </main>
  )
}

export default NotFound