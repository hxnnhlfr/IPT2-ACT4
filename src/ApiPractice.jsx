import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./api.css";
import { Modal } from "bootstrap";

const ApiPractice = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ title: "", body: "" });
  const [editId, setEditId] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);


  const submitModalRef = useRef(null);
  const submitModalInstance = useRef(null);

 
  const deleteModalRef = useRef(null);
  const deleteModalInstance = useRef(null);

  useEffect(() => {
    document.title = "API Functionality";
    fetchPosts();

    submitModalInstance.current = new Modal(submitModalRef.current);
    deleteModalInstance.current = new Modal(deleteModalRef.current);
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
      );
      setPosts(res.data);
    } catch (err) {
      setError("Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.body) return;

    setSubmitLoading(true);
    setError("");

    try {
      if (editId) {
        const res = await axios.put(
          `https://jsonplaceholder.typicode.com/posts/${editId}`,
          form
        );
        setPosts(posts.map((p) => (p.id === editId ? res.data : p)));
        setEditId(null);
      } else {
        const res = await axios.post(
          "https://jsonplaceholder.typicode.com/posts",
          form
        );
        setPosts([res.data, ...posts]);
      }

      setForm({ title: "", body: "" });

      // ✅ Show Submit Success Modal
      submitModalInstance.current.show();

    } catch (err) {
      setError("Failed to submit");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (post) => {
    setForm({ title: post.title, body: post.body });
    setEditId(post.id);
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setError("");

    try {
      await axios.delete(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );

      setPosts(posts.filter((p) => p.id !== id));

      deleteModalInstance.current.show();

    } catch (err) {
      setError("Failed to delete");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="api-practice">
      <h1>API Practice</h1>

      <form className="post-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />
        <textarea
          placeholder="Body"
          value={form.body}
          onChange={(e) =>
            setForm({ ...form, body: e.target.value })
          }
        ></textarea>
        <button
          type="submit"
          className="btn submit"
          disabled={submitLoading}
        >
          {submitLoading
            ? editId
              ? "Updating..."
              : "Submitting..."
            : editId
            ? "Update"
            : "Submit"}
        </button>
      </form>

      {loading && <p className="loading">Loading posts...</p>}
      {error && <p className="error">{error}</p>}

      <table className="posts-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button
                  className="btn edit"
                  onClick={() => handleEdit(post)}
                  disabled={deletingId === post.id}
                >
                  Edit
                </button>
                <button
                  className="btn delete"
                  onClick={() => handleDelete(post.id)}
                  disabled={deletingId === post.id}
                >
                  {deletingId === post.id
                    ? "Deleting..."
                    : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* SUBMIT SUCCESS MODAL */}
      <div className="modal fade" tabIndex="-1" ref={submitModalRef}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Success</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <p>
                {editId
                  ? "Post updated successfully!"
                  : "Post submitted successfully!"}
              </p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">
                OK
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DELETE SUCCESS MODAL */}
      <div className="modal fade" tabIndex="-1" ref={deleteModalRef}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Success</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <p>Post deleted successfully!</p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">
                OK
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ApiPractice;