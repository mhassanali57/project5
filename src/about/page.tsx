// rafce
const About = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-center">About Us</h1>
      <p className="text-center text-gray-700 max-w-3xl mx-auto">
        We are a passionate team of developers focused on creating user-friendly, modern web apps.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
          <p className="text-gray-600">Deliver fast and beautiful digital solutions for everyone.</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Our Vision</h2>
          <p className="text-gray-600">Empower developers to build with simplicity and performance.</p>
        </div>
      </div>
    </div>
  )
}

export default About
