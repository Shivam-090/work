import { useState } from "react";

const faqs = [
  { q: "What is logistics?", a: "Logistics is the detailed coordination of operations for efficient delivery." },
  { q: "Why is logistics important?", a: "It reduces costs, improves delivery times, and enhances customer satisfaction." },
  { q: "Can AI help in logistics?", a: "Yes, AI can optimize routes, predict delays, and automate tracking." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
      {faqs.map((faq, index) => (
        <div key={index} className="mb-4 border rounded shadow-sm">
          <button
            className="w-full text-left px-4 py-3 bg-gray-100 hover:bg-gray-200"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            {faq.q}
          </button>
          {openIndex === index && (
            <div className="px-4 py-3 text-gray-700">{faq.a}</div>
          )}
        </div>
      ))}
    </section>
  );
}
