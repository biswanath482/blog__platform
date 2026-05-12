import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import API from "../api";

import "../styles/CreatePost.css";

function CreatePost() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/posts", form);

    navigate("/");
  };

  return (
    <>
      <Navbar />

      <div className="create-page">
        <form className="create-card" onSubmit={handleSubmit}>
          <h1>Create New Blog</h1>

          <input
            type="text"
            placeholder="Enter blog title"
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
          />

          <textarea
            rows="10"
            placeholder="Write your blog content..."
            onChange={(e) =>
              setForm({
                ...form,
                content: e.target.value,
              })
            }
          />

          <button type="submit">Publish Blog</button>
        </form>
      </div>
    </>
  );
}

export default CreatePost;
