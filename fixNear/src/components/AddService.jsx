
import { useState } from 'react'

function AddService() {
  const [title, setTitle] = useState('')
  const [icon, setIcon] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const response = await fetch(
        'http://localhost:5000/api/services',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ title, icon })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to add service')
      }

      setMessage('Service added successfully!')
      setTitle('')
      setIcon('')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-xl">

        <h1 className="text-3xl font-bold text-gray-900">
          Add a New Service
        </h1>

        <p className="mt-2 text-gray-500">
          Expand your FixNear service offerings.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Service Name
            </label>

            <input
              type="text"
              placeholder="e.g. Electrician"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Font Awesome Icon
            </label>

            <input
              type="text"
              placeholder="e.g. fa-bolt"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          <div className="rounded-xl bg-gray-50 p-5">
            <p className="mb-3 text-sm font-semibold text-gray-600">
              Service Preview
            </p>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <i className={`fa-solid ${icon} text-2xl`}></i>
              </div>

              <span className="font-semibold text-gray-800">
                {title || 'Service Name'}
              </span>
            </div>
          </div>

          {message && (
            <p className="text-sm text-blue-600">{message}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Add Service
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddService
