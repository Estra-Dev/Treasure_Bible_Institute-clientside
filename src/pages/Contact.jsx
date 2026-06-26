export default function Contact() {
  return (
    <>
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-10">Contact Us</h1>

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-xl font-semibold">Contact Information</h3>

              <div className="mt-6 space-y-3">
                <p>Phone: +234 xxx xxx xxxx</p>
                <p>Email: info@school.com</p>
                <p>Port Harcourt, Nigeria</p>
              </div>
            </div>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border p-3 rounded"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border p-3 rounded"
              />

              <textarea
                rows="5"
                placeholder="Message"
                className="w-full border p-3 rounded"
              />

              <button className="bg-black text-white px-5 py-3 rounded">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
