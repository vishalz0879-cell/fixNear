import { useState } from 'react'
import { useNavigate,Link } from 'react-router'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error,setError]=useState('')
  const navigate=useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if(email.trim()===''){
        setError('Please enter email ')
        return
    }
    if(password.trim()===''){
        setError('Please enter password')
        return
    }
    setError('')
    console.log({ email, password })
    navigate('/dashboard')
  }

  return (
    <section className="px-6 py-16">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-sm rounded-lg border border-gray-200 p-6"
      >
        <h1 className="text-2xl font-bold text-gray-900">Login</h1>

        <label htmlFor="email" className="mt-6 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        />

        <label htmlFor="password" className="mt-4 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        />

        <button
          type="submit"
          className="mt-6 w-full cursor-pointer rounded bg-purple-600 px-4 py-2 font-semibold text-white transition hover:bg-purple-700"
        >
          Login
        </button>
        {error &&<p className='mt-3 text-sm text-red-600'>{error}</p>}
        <p className="mt-4 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/signup" className="text-purple-600 hover:underline">
                Sign up
            </Link>
        </p>
      </form>
    </section>
  )
}

export default Login