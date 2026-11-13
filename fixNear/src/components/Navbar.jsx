function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-purple-300 px-6 py-4 shadow">
      <div className="flex items-center gap-2 text-xl font-bold text-blue-600">
        <i className="fa-solid fa-bolt"></i>
        <span>FixNear</span>
      </div>

      <div className="flex items-center gap-6">
        <a href="#services" className="hover:text-blue-600">Services</a>
        <a href="#how-it-works" className="hover:text-blue-600">How it works</a>
         <a href="#technician" className="hover:text-blue-600">Become a technician</a>
        <a href="#login" className="rounded bg-blue-600 px-4 py-2 text-white">Login</a>
       
      </div>
    </nav>
  )
}

export default Navbar
