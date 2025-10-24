export default function InfoSection({ title, description, image }) {
  return (
    <section className="py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6">
        {image && <img src={image} alt={title} className="w-1/2 rounded shadow" />}
        <div>
          <h2 className="text-2xl font-bold mb-4">{title}</h2>
          <p className="text-gray-700">{description}</p>
        </div>
      </div>
    </section>
  );
}
