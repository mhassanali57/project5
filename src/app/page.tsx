// rafce
const Home = () => {
  return (
    <div className="space-y-16">
      {/* Welcome Section */}
      <section className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Our Website</h1>
        <p className="text-gray-600 text-lg">
          We build beautiful web experiences with Next.js and Tailwind CSS.
        </p>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-6 text-center">Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {['Fast', 'Responsive', 'Modern'].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">{item}</h3>
              <p className="text-gray-600">This feature helps improve user experience and performance.</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white p-8 rounded-lg text-center">
        <h2 className="text-2xl font-semibold mb-2">Let’s Build Something Great</h2>
        <p>Check out our About and Contact pages to learn more about us.</p>
      </section>
    </div>
  )
}

export default Home
