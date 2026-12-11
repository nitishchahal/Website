import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { blogData } from "../components/blogdata";
import {
  Calendar,
  User,
  Tag,
  Clock,
  MessageSquare,
  AtSign,
  PenTool,
  Share2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import BlogSidebar from "../components/BlogSidebar";
import PageHero from "../components/PageHero";
import bg from "../Assets/Images/hero1.png";

const BlogSingle = () => {

  const { slug } = useParams();
  const navigate = useNavigate();

  const [scrollProgress, setScrollProgress] = useState(0);

  // ✅ COMMENT STATES
  const [comments, setComments] = useState([]);

  const [commentForm, setCommentForm] = useState({
    name: "",
    email: "",
    text: ""
  });

  const [loading, setLoading] = useState(false);


  const blogIndex = blogData.findIndex((b) => b.slug === slug);
  const blog = blogData[blogIndex];

  const prevPost =
    blogIndex === 0
      ? blogData[blogData.length - 1]
      : blogData[blogIndex - 1];

  const nextPost =
    blogIndex === blogData.length - 1
      ? blogData[0]
      : blogData[blogIndex + 1];



  // ✅ FETCH COMMENTS FROM DATABASE
  const fetchComments = async () => {

    try {

      const res = await fetch(
        `http://localhost:5000/api/comments/${slug}`
      );

      if (!res.ok) return;

      const data = await res.json();

      setComments(data);

    } catch (error) {

      console.log("Fetch comment error:", error);

    }

  };



  useEffect(() => {

    fetchComments();

    const handleScroll = () => {

      const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        (window.scrollY / totalHeight) * 100;

      setScrollProgress(progress);

    };

    window.addEventListener("scroll", handleScroll);

    window.scrollTo({ top: 0, behavior: "smooth" });

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, [slug]);



  // ✅ HANDLE INPUT CHANGE
  const handleCommentChange = (e) => {

    setCommentForm({
      ...commentForm,
      [e.target.name]: e.target.value
    });

  };



  // ✅ HANDLE COMMENT SUBMIT
  const handleCommentSubmit = async (e) => {

    e.preventDefault();

    if (!commentForm.name || !commentForm.email || !commentForm.text) {

      alert("Please fill all fields");

      return;

    }

    setLoading(true);

    try {

      const newComment = {

        blogSlug: slug,

        name: commentForm.name,

        email: commentForm.email,

        text: commentForm.text

      };

      const res = await fetch(
        "http://localhost:5000/api/comments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(newComment)
        }
      );

      if (res.ok) {

        // instantly show comment
        setComments([
          {
            ...newComment,
            createdAt: new Date()
          },
          ...comments
        ]);

        setCommentForm({
          name: "",
          email: "",
          text: ""
        });

      }

    } catch (error) {

      console.log("Submit error:", error);

    }

    setLoading(false);

  };



  if (!blog) {

    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">
          Post Not Found
        </h2>

        <Link
          to="/blog"
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
        >
          Return to Blog
        </Link>

      </div>
    );

  }



  const StatItem = ({ icon: Icon, label }) => (
    <div className="flex items-center gap-2 border-r border-slate-200 last:border-0 pr-4 last:pr-0">
      <Icon size={14} className="text-indigo-600" />
      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">
        {label}
      </span>
    </div>
  );



  return (

    <div className="bg-[#fcfdfe] min-h-screen selection:bg-indigo-100 selection:text-indigo-900">

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 z-50 bg-slate-100">
        <div
          className="h-full bg-indigo-600 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>


      <PageHero
        bgImage={bg}
        title={blog.shortTitle || blog.title}
        breadcrumb={`HOME / BLOG / ${blog.category[0]}`}
      />


      <section className="py-12 lg:py-24 relative">

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">


          {/* LEFT */}
          <div className="lg:col-span-8">

            <article className="group">

              <div className="flex flex-wrap items-center gap-4 mb-8">

                <StatItem icon={Calendar} label={blog.date} />

                <StatItem icon={User} label={blog.author} />

                <StatItem icon={Clock} label="5 Min Read" />

              </div>



              <h1 className="text-4xl lg:text-5xl font-black text-slate-900 mb-8 leading-[1.15] tracking-tight">

                {blog.title}

              </h1>



              <div className="relative mb-10 overflow-hidden rounded-[2.5rem] shadow-2xl shadow-slate-200/60">

                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />

              </div>



              <div className="prose prose-lg max-w-none text-slate-600 font-medium leading-relaxed mb-12">

                {blog.content.split("\n").map((p, i) => (
                  <p key={i} className="mb-6 drop-shadow-sm">{p}</p>
                ))}

              </div>



              {/* COMMENTS */}

              <div className="space-y-10">

                <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">

                  <MessageSquare size={24} className="text-indigo-600" />

                  Discussion

                  <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">

                    {comments.length}

                  </span>

                </h3>



                <div className="grid gap-6">

                  {comments.map((comment, idx) => (

                    <div key={idx} className="flex gap-5 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">

                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center font-black text-white shrink-0">

                        {comment.name?.charAt(0)}

                      </div>



                      <div className="space-y-1">

                        <div className="flex items-center gap-3">

                          <h4 className="font-black text-slate-900 text-base">

                            {comment.name}

                          </h4>

                          <span className="text-[10px] text-slate-400 font-black uppercase">

                            {new Date(comment.createdAt).toLocaleDateString()}

                          </span>

                        </div>



                        <p className="text-slate-600 text-[15px]">

                          {comment.text}

                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              </div>



              {/* FORM */}

              <div className="mt-16 p-8 lg:p-12 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden">

                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full" />



                <h3 className="text-2xl font-black mb-8 flex items-center gap-3">

                  <PenTool size={24} className="text-indigo-400"/>

                  Join the Conversation

                </h3>



                <form
                  onSubmit={handleCommentSubmit}
                  className="space-y-5 relative z-10"
                >

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div className="relative">

                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18}/>

                      <input
                        name="name"
                        value={commentForm.name}
                        onChange={handleCommentChange}
                        type="text"
                        placeholder="Name*"
                        className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 rounded-2xl text-sm outline-none focus:border-indigo-400 transition-all placeholder:text-slate-500"
                      />

                    </div>



                    <div className="relative">

                      <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18}/>

                      <input
                        name="email"
                        value={commentForm.email}
                        onChange={handleCommentChange}
                        type="email"
                        placeholder="Email*"
                        className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 rounded-2xl text-sm outline-none focus:border-indigo-400 transition-all placeholder:text-slate-500"
                      />

                    </div>

                  </div>



                  <textarea
                    name="text"
                    value={commentForm.text}
                    onChange={handleCommentChange}
                    rows="5"
                    placeholder="Your insights..."
                    className="w-full bg-white/5 border border-white/10 py-4 px-6 rounded-2xl text-sm outline-none focus:border-indigo-400 transition-all resize-none placeholder:text-slate-500"
                  />



                  <button
                    type="submit"
                    disabled={loading}
                    className="group w-full md:w-auto px-10 py-4 bg-gradient-to-r from-[#6b31ef] to-[#3a7af5] text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-indigo-300/40 transition-all duration-300 hover:shadow-indigo-400/50 active:scale-95 flex items-center justify-center gap-3"
                  >

                    <span>

                      {loading ? "Posting..." : "Submit Comment"}

                    </span>

                  </button>

                </form>

              </div>

            </article>

          </div>


          {/* SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <div className="bg-white/50 backdrop-blur-sm border border-slate-100 rounded-[2.5rem] p-12 shadow-sm">
              <BlogSidebar />
            </div>
          </aside>

        </div>

      </section>

    </div>

  );

};

export default BlogSingle;
