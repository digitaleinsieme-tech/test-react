import { useState, useEffect } from "react";

function ListPosts() {
  const [posts, setPosts] = useState([]);
  const url = "https://jsonplaceholder.typicode.com/posts";

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(json => {
        console.log("JSON:", json);
        setPosts(json);
      })
      .catch(err => console.error("Errore fetch:", err));
  }, []); // ← importante: esegue solo 1 volta al caricamento del componente

  return (
    <div className="p-6">
  <h1 className="text-2xl mb-4">Lista Post</h1>

  {posts.length === 0 && <p>Caricamento...</p>}

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
    {posts
      .filter(post => post.id < 10)
      .map(post => (
        <div
          key={post.id}
          className="bg-white p-4 rounded-xl shadow border
            transform transition duration-300 hover:-translate-y-2
            hover:shadow-lg"
        >
          <h2 className="font-bold text-lg mb-2">{post.title}</h2>
          <p className="text-gray-700">{post.body}</p>
        </div>
      ))}
  </div>
</div>

  );
}

export default ListPosts;
