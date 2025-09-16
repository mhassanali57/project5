// rafce
const Contact = () => {
  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow space-y-6">
      <h1 className="text-3xl font-bold text-center">Contact Us</h1>
      <p className="text-center text-gray-600">We’d love to hear from you. Fill out the form below.</p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 rounded px-4 py-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 rounded px-4 py-2"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full border border-gray-300 rounded px-4 py-2"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}

export default Contact
