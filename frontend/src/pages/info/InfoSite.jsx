import Hero from "../../components/info/Hero";
import About from "../../components/info/About";
import ArticleList from "../../components/info/ArticleList";
import FAQ from "../../components/info/Faq";
import AIChat from "../../components/info/AiChat";
import Footer from "../../components/info/Footer";

export default function InfoSite() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Hero />
      <About />
      
      <ArticleList />
    
      <FAQ />

      <AIChat /> {/* Placeholder for future AI chat integration */}

      <Footer />
    </div>
  );
}
