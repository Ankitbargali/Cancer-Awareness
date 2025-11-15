import React from "react";

function QuoteBox() {
  const [quote, setQuote] = React.useState("Loading...");

  React.useEffect(() => {
    fetch("https://api.allorigins.win/raw?url=https://zenquotes.io/api/random")
      .then((res) => res.json())
      .then((data) => setQuote(data[0].q))
      .catch((err) => {
        console.log(err);
        setQuote("Unable to fetch quote at the moment.");
      });
  }, []);

  return <p className="italic text-gray-700">{quote}</p>;
}

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col items-center text-gray-800">
      {/* Banner Section */}
      <section className="w-full bg-purple-600 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Cancer Awareness & Support</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Together we can raise awareness, support patients, and bring hope.
        </p>
        <img
          src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=60"
          alt="Cancer Awareness Banner"
          className="mt-8 mx-auto rounded-2xl shadow-lg w-full max-w-3xl"
        />
      </section>

      {/* Quotes Section */}
      <section className="w-full max-w-xl bg-white shadow-md rounded-2xl p-6 mt-10 mx-4 text-center">
        <h2 className="text-2xl font-semibold mb-4">Daily Inspiration</h2>
        <QuoteBox />
      </section>

      {/* Contact Form */}
      <section className="w-full max-w-lg bg-white shadow-md rounded-2xl p-8 mt-10 mb-16 mx-4">
        <h2 className="text-2xl font-semibold mb-6 text-center">Contact Us</h2>

        <form className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          ></textarea>

          <button
            type="button"
            className="bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}
