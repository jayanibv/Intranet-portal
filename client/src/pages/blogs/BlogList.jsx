import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    api.get("/blogs").then(res => setBlogs(res.data));
  }, []);

  return (
    <div className="p-6">
      {/* Header Row */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Blogs</h1>
        <Link
          to="/blogs/create"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow transition"
        >
          + New Blog
        </Link>
      </div>

      {/* Blog List */}
      <ul className="space-y-3">
        {blogs.map(blog => (
          <li key={blog.id} className="border p-4 rounded bg-white shadow-sm">
            <h2 className="font-semibold text-lg">{blog.title}</h2>
            <p className="mt-1 text-gray-700">{blog.content}</p>
            <p className="text-sm text-gray-500 mt-2">
              By {blog.author?.name || "Unknown"} on{" "}
              {new Date(blog.createdAt).toLocaleDateString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
