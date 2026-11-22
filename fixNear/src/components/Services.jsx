
import { useState, useEffect } from 'react'
import ServiceCard from './ServiceCard'

function Services() {
  const [services, setServices] = useState([])

  const [editingId, setEditingId] = useState(null)
  const [title, setTitle] = useState('')
  const [icon, setIcon] = useState('')

  // Fetch services from backend
  useEffect(() => {
    fetch('http://localhost:5000/api/services')
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((error) => console.log(error))
  }, [])

  // Update service
  async function handleUpdate(e) {
    e.preventDefault()

    try {
      const response = await fetch(
        `http://localhost:5000/api/services/${editingId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            title,
            icon
          })
        }
      )

      const updatedService = await response.json()

      if (!response.ok) {
        throw new Error(updatedService.message || 'Update failed')
      }

      // Update React state
      setServices((prevServices) =>
        prevServices.map((service) =>
          service._id === editingId ? updatedService : service
        )
      )

      // Clear form
      setEditingId(null)
      setTitle('')
      setIcon('')

      alert('Service updated successfully!')
    } catch (error) {
      console.log(error)
      alert(error.message)
    }
  }

  return (
    <section id="services" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">

        <h2 className="text-center text-3xl font-bold text-gray-900">
          Services
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {services.map((service) => (
            <div key={service._id}>
              <ServiceCard
                icon={service.icon}
                title={service.title}
              />

              <button
                onClick={() => {
                  setEditingId(service._id)
                  setTitle(service.title)
                  setIcon(service.icon)
                }}
                className="mt-2 w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Edit
              </button>
            </div>
          ))}
        </div>

        {editingId && (
          <form
            onSubmit={handleUpdate}
            className="mx-auto mt-10 max-w-md space-y-4 rounded-xl border p-6 shadow-sm"
          >
            <h3 className="text-xl font-bold">Edit Service</h3>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Service title"
              className="w-full rounded-lg border p-3"
              required
            />

            <input
              type="text"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              placeholder="Service icon"
              className="w-full rounded-lg border p-3"
              required
            />

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-green-600 p-3 text-white hover:bg-green-700"
              >
                Update Service
              </button>

              <button
                type="button"
                onClick={() => {
                  setEditingId(null)
                  setTitle('')
                  setIcon('')
                }}
                className="flex-1 rounded-lg bg-gray-200 p-3 text-gray-800"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

      </div>
    </section>
  )
}

export default Services
