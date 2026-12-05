import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createPost, deletePost, getPosts } from "./api";

export default function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const queryClient = useQueryClient();

  const postsQuery = useQuery({ queryKey: ["posts"], queryFn: getPosts });
  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      setTitle(""); setContent(""); setAuthor("");
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    }
  });
  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] })
  });

  function handleSubmit(event) {
    event.preventDefault();
    createMutation.mutate({ title, content, author: author || "Anonymous" });
  }

  return (
    <main className="container">
      <header className="hero">
        <p className="eyebrow">WRITE · SHARE · LEARN</p>
        <h1>DevSpace<span>.</span></h1>
        <p>A small space for ideas, stories and things worth sharing.</p>
      </header>

      <section className="panel">
        <h2>Create a post</h2>
        <form onSubmit={handleSubmit}>
          <input value={title} onChange={e => setTitle(e.target.value)}
            placeholder="Post title" maxLength="160" required />
          <input value={author} onChange={e => setAuthor(e.target.value)}
            placeholder="Your name (optional)" />
          <textarea value={content} onChange={e => setContent(e.target.value)}
            placeholder="Write something..." rows="5" required />
          <button disabled={createMutation.isPending}>
            {createMutation.isPending ? "Publishing..." : "Publish post"}
          </button>
          {createMutation.isError && <p className="error">Could not publish post.</p>}
        </form>
      </section>

      <section className="posts">
        <div className="section-heading">
          <h2>Latest posts</h2>
          <span>{postsQuery.data?.length ?? 0} posts</span>
        </div>
        {postsQuery.isLoading && <p>Loading posts...</p>}
        {postsQuery.isError && <p className="error">Unable to load posts. Check the API connection.</p>}
        {postsQuery.data?.length === 0 && <p className="muted">No posts yet. Create the first one.</p>}
        {postsQuery.data?.map(post => (
          <article className="post" key={post._id}>
            <div className="post-top">
              <div>
                <h3>{post.title}</h3>
                <p className="meta">By {post.author} · {new Date(post.createdAt).toLocaleString()}</p>
              </div>
              <button className="delete" onClick={() => deleteMutation.mutate(post._id)}
                disabled={deleteMutation.isPending}>Delete</button>
            </div>
            <p className="content">{post.content}</p>
          </article>
        ))}
      </section>
      <footer>DevSpace · MERN + Docker + Cloud Run</footer>
    </main>
  );
}