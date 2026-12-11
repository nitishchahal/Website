import { blogData } from "./blogdata";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import BlogContactCard from "./BlogContactCard";
import { useState } from "react";
import { Search, Hash, ChevronRight, Zap, TrendingUp } from "lucide-react";

const TAG_LIMIT = 12;

const BlogSidebar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showAllTags, setShowAllTags] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const activeCategory = searchParams.get("category");
  const activeTag = searchParams.get("tag");

  // CATEGORY COUNT LOGIC
  const categoryCount = blogData.reduce((acc, blog) => {
    blog.category.forEach(cat => {
      acc[cat] = (acc[cat] || 0) + 1;
    });
    return acc;
  }, {});

  const categories = Object.entries(categoryCount);

  // TAG COUNT LOGIC
  const tagCount = blogData.reduce((acc, blog) => {
    blog.tags?.forEach(tag => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {});

  const tags = Object.entries(tagCount);
  const visibleTags = showAllTags ? tags : tags.slice(0, TAG_LIMIT);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // You can implement search logic here or navigate to a search results page
      console.log("Searching for:", searchTerm);
    }
  };

  return (
    <aside className="space-y-10">
      
      {/* 1. MODERN SEARCH BAR */}
      <div className="relative group">
        <form onSubmit={handleSearch}>
          <input 
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
        </form>
      </div>

      {/* 2. RECENT POSTS (CLEANER LIST) */}
      <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <Zap size={20} className="text-amber-500 fill-amber-500" />
          <h3 className="font-extrabold text-slate-900 text-xl">Recent Stories</h3>
        </div>
        <div className="space-y-6">
          {blogData.slice(0, 4).map(b => (
            <Link key={b.id} to={`/blog/${b.slug}`} className="flex gap-4 group">
              <div className="flex-shrink-0 relative overflow-hidden w-20 h-20 rounded-2xl">
                <img 
                  src={b.image} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  alt={b.title}
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[10px] uppercase tracking-widest text-indigo-600 font-bold mb-1">
                  {b.category[0]}
                </span>
                <p className="text-sm font-bold text-slate-800 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {b.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 3. CATEGORIES (INTERACTIVE LIST) */}
      <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
        <h3 className="font-extrabold text-slate-900 text-xl mb-6">Categories</h3>
        <div className="space-y-2">
          <button
            onClick={() => navigate("/blog")}
            className={`w-full flex items-center justify-between p-3 rounded-xl transition-all font-bold text-sm
              ${!activeCategory && !activeTag ? "bg-indigo-50 text-indigo-600" : "text-slate-600 hover:bg-slate-50"}`}
          >
            <span>All Articles</span>
            <ChevronRight size={16} />
          </button>

          {categories.map(([cat, count]) => (
            <button
              key={cat}
              onClick={() => navigate(`/blog?category=${cat}`)}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-all text-sm font-medium
                ${activeCategory === cat ? "bg-indigo-50 text-indigo-600 font-bold" : "text-slate-600 hover:bg-slate-50"}`}
            >
              <span>{cat}</span>
              <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold 
                ${activeCategory === cat ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. CALL TO ACTION (YOUR COMPONENT) */}
      <div className="transform hover:-translate-y-2 transition-transform duration-500">
        <BlogContactCard />
      </div>

      {/* 5. TAG CLOUD (MODERN PILLS) */}
      <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp size={20} className="text-indigo-600" />
          <h3 className="font-extrabold text-slate-900 text-xl">Popular Tags</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {visibleTags.map(([tag, count]) => (
            <button
              key={tag}
              onClick={() => navigate(`/blog?tag=${tag}`)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border
                ${activeTag === tag 
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" 
                  : "bg-white border-slate-100 text-slate-500 hover:border-indigo-200 hover:text-indigo-600"}`}
            >
              <Hash size={12} />
              {tag}
            </button>
          ))}
        </div>

        {tags.length > TAG_LIMIT && (
          <button
            onClick={() => setShowAllTags(p => !p)}
            className="mt-6 w-full py-3 rounded-xl border border-dashed border-slate-200 text-slate-400 text-xs font-bold hover:border-indigo-400 hover:text-indigo-600 transition-all"
          >
            {showAllTags ? "VIEW LESS" : "EXPLORE ALL TAGS"}
          </button>
        )}
      </div>

    </aside>
  );
};

export default BlogSidebar;