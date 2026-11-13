import ServiceCard from './ServiceCard'

const services = [
  { id: 1, title: 'Electrician', icon: 'fa-bolt' },
  { id: 2, title: 'Plumber', icon: 'fa-faucet' },
  { id: 3, title: 'AC Repair', icon: 'fa-snowflake' },
  { id: 4, title: 'Cleaning', icon: 'fa-broom' },
  {id: 5,  title: 'Carpenter',icon:'fa-hammer'},
  {id:6,title:'Painter',icon:'fa-paint-roller'},
]

function Services() {
  return (
    <section id="services" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-gray-900">
          Services
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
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