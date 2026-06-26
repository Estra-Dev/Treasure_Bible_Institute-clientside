import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg">Treasure Bible Institute</h3>

          <p className="mt-3 text-gray-600">
            Equipping believers for ministry, leadership, and spiritual growth.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Quick Links</h3>

          <div className="space-y-2">
            <Link to="/">Home</Link>
            <br />
            <Link to="/about">About</Link>
            <br />
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-3">Contact</h3>

          <p>Email: info@school.com</p>
          <p>Phone: +234 xxx xxx xxxx</p>
        </div>
      </div>
    </footer>
  );
}
