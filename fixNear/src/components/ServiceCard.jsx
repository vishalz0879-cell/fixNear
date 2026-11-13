function ServiceCard({ icon, title }) {
  return (
    <div className="rounded-lg border border-gray-200 p-6 text-center">
      <i className={`fa-solid ${icon} text-3xl text-blue-600`}></i>
      <h3 className="mt-3 font-semibold text-gray-900">{title}</h3>
    </div>
  )
}

export default ServiceCard