import { useState, useEffect } from "react";
import { blogData } from "../components/blogdata";
import { Link, useSearchParams } from "react-router-dom";
import {
  Calendar,
  User,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  ArrowRight
} from "lucide-react";
import BlogSidebar from "../components/BlogSidebar";
import PageHero from "../components/PageHero";
import bg from "../Assets/Images/image_064765.png";

const POSTS_PER_PAGE = 3;

const Blog = () => {
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category");
  const selectedTag = searchParams.get("tag");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBlogs = blogData.filter((blog) => {
    if (selectedCategory) return blog.category.includes(selectedCategory);
    if (selectedTag) return blog.tags?.includes(selectedTag);
    return true;
  });

  useEffect(() => {
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedCategory, selectedTag]);

  const totalPages = Math.ceil(filteredBlogs.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentBlogs = filteredBlogs.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div className="bg-[#f8fafc] min-h-screen font-sans relative overflow-hidden">
      
      {/* BACKGROUND DECORATION */}
      <div className="absolute top-[15%] -left-[5%] w-[30%] h-[30%] bg-indigo-200/20 blur-[100px] rounded-full -z-10 border " />
      <div className="absolute bottom-[10%] -right-[5%] w-[25%] h-[25%] bg-blue-200/20 blur-[80px] rounded-full -z-10" />

      <PageHero
        bgImage={bg}
        breadcrumb={
          selectedCategory ? `HOME / BLOG / ${selectedCategory}` : 
          selectedTag ? `HOME / BLOG / POPULAR TAG / ${selectedTag}` : "HOME / BLOG"
        }
        title={selectedCategory || selectedTag || "Insights & News"}
      />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* LEFT: BLOG LIST */}
          <div className="lg:col-span-8 space-y-12 ">
            {currentBlogs.map((blog) => (
              <article
                key={blog.id}
                className="group relative bg-white rounded-[2.5rem] border border-slate-200 hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] transition-all duration-700"
              >
                <div className="p-8 lg:p-14 ">
                  
                  {/* --- 1. META CONTENT (TOP PLACEMENT) --- */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        <Calendar size={14} className="text-indigo-500" />
                        {blog.date}
                      </div>
                      <div className="w-[1px] h-3 bg-slate-200 hidden sm:block" />
                      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        <User size={14} className="text-indigo-500" />
                        {blog.author.split(' ')[0]}
                      </div>
                      <div className="w-[1px] h-3 bg-slate-200 hidden sm:block" />
                      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        <MessageCircle size={14} className="text-indigo-500" />
                        {blog.comments.length} Comments
                      </div>
                    </div>
                    
                    <span className="hidden md:flex items-center gap-2 text-[9px] font-black px-3 py-1.5 bg-slate-50 text-slate-400 rounded-lg border border-slate-100">
                      <Clock size={12} />
                      5 MIN READ
                    </span>
                  </div>

                  {/* --- 2. IMAGE (AFTER META) --- */}
                  <div className="relative overflow-hidden aspect-[16/7] rounded-[2rem] mb-10 group-hover:shadow-2xl transition-all duration-500 ">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute top-6 left-6">
                      <span className="bg-slate-900/90 backdrop-blur text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl">
                        {blog.category[0]}
                      </span>
                    </div>
                  </div>

                  {/* --- 3. TEXT CONTENT --- */}
                  <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-6 leading-[1.2] group-hover:text-indigo-600 transition-colors">
                    <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
                  </h2>

                  <p className="text-slate-500 text-lg leading-relaxed mb-10 line-clamp-2">
                    {blog.excerpt}
                  </p>

                  {/* --- 4. THE SPECIFIC BUTTON --- */}
                  <Link
                    to={`/blog/${blog.slug}`}
                    className="group/btn inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#6b31ef] to-[#3a7af5] text-white text-[11px] font-black uppercase rounded-md shadow-lg shadow-indigo-200/50 hover:shadow-indigo-300/50 transition-all duration-300 active:scale-95"
                  >
                    <span>Read Full Story</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-3 h-3 -rotate-45 group-hover/btn:rotate-0 transition-transform duration-300"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>

                </div>
              </article>
            ))}

            {/* ENHANCED PAGINATION */}
            {totalPages > 1 && (
              <nav className="flex items-center justify-center gap-4 pt-10">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="w-12 h-12 flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:bg-white hover:text-indigo-600 hover:shadow-xl transition-all disabled:opacity-30"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex gap-2 p-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-11 h-11 rounded-xl font-black text-[11px] transition-all
                        ${currentPage === i + 1
                          ? "bg-indigo-600 text-white shadow-lg scale-110"
                          : "bg-transparent text-slate-400 hover:text-slate-900"
                        }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </button>
                  ))}
                </div>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="w-12 h-12 flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:bg-white hover:text-indigo-600 hover:shadow-xl transition-all disabled:opacity-30"
                >
                  <ChevronRight size={20} />
                </button>
              </nav>
            )}
          </div>

          {/* RIGHT: SIDEBAR */}
          <aside className="lg:col-span-4 sticky top-10 h-fit">
            <BlogSidebar />
          </aside>

        </div>
      </section>
    </div>
  );
};

export default Blog;