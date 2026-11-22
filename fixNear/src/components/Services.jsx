import ServiceCard from './ServiceCard'
import { useState, useEffect } from 'react'


function Services() {
  const [services, setServices] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/services')
      .then((res) => res.json())
      .then((data) => setServices(data))
  }, [])
  return (
    <section id="services" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-gray-900">
          Services
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {services.map((service) => (
            <ServiceCard
              key={service._id}
              icon={service.icon}
              title={service.title}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services