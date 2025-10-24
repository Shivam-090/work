import { articles } from "../../data/Article";
import { useNavigate } from "react-router-dom";

export default function ArticleList() {
  const navigate = useNavigate();

  return (
    <section className="py-12 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Articles</h2>
      <ul className="space-y-4">
        {articles.map((article) => (
          <li
            key={article.id}
            className="p-4 border rounded shadow hover:bg-gray-100 cursor-pointer"
            onClick={() => navigate(`/info/article/${article.id}`)}
          >
            {article.title}
          </li>
        ))}
      </ul>
    </section>
  );
}
