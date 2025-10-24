import { useParams, useNavigate } from "react-router-dom";
import { articles } from "../../data/Article";

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();

  const article = articles.find((a) => a.id === parseInt(id));

  if (!article) return <p className="text-center mt-20 text-red-500">Article not found</p>;

  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <button
        onClick={() => navigate("/info")}
        className="mb-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        ← Back to Articles
      </button>

      <h1 className="text-4xl font-bold mb-6">{article.title}</h1>
      <p className="text-gray-700 text-lg">{article.content}</p>
    </div>
  );
}
