import { useState } from 'react'
import { useNavigate,Link } from 'react-router'

function Signup() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'customer',
  })
  const [error, setError] = useState('')
  const navigate=useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (form.name.trim() === '') {
      setError('Please enter your name')
      return
    }
    if (form.email.trim() === '') {
      setError('Please enter your email')
      return
    }
    if (!/^\d{10}$/.test(form.phone)) {
      setError('Phone number must be exactly 10 digits')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setError('')
    console.log(form)
    navigate('/login')
  }

  return (
    <section className="px-6 py-16">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-sm rounded-lg border border-gray-200 p-6"
      >
        <h1 className="text-2xl font-bold text-gray-900">Sign up</h1>

        <label htmlFor="name" className="mt-6 block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        />

        <label htmlFor="email" className="mt-4 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        />

        <label htmlFor="phone" className="mt-4 block text-sm font-medium">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        />

        <label htmlFor="password" className="mt-4 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        />

        <label htmlFor="role" className="mt-4 block text-sm font-medium">
          I am a
        </label>
        <select
          id="role"
          name="role"
          value={form.role}
          onChange={handleChange}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        >
          <option value="customer">Customer</option>
          <option value="technician">Technician</option>
        </select>

        <button
          type="submit"
          className="mt-6 w-full cursor-pointer rounded bg-purple-600 px-4 py-2 font-semibold text-white transition hover:bg-purple-700"
        >
          Create account
        </button>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </section>
  )
}

export default Signup