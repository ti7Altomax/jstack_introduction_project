import React, { useState } from "react";
import Post from "../Post";
import PropTypes from "prop-types";

export default function App() {
  const [posts, setPosts] = useState([
    {
      id: crypto.randomUUID,
      title: "Titulo",
      subtitle: "Subtitulo",
      likes: 20,
      read: true,
    },
    {
      id: crypto.randomUUID(),
      title: "Titulo 2",
      subtitle: "Subtitulo",
      likes: 10,
      read: false,
    },
    {
      id: crypto.randomUUID(),
      title: "Titulo 3",
      subtitle: "Subtitulo",
      likes: 50,
      read: true,
    },
  ]);

  function handleRefresh() {
    setPosts((prevState) => [
      ...prevState, //o react só recebe o posts no momento que for chama atualização e recebe o valor
      {
        id: crypto.randomUUID(),
        title: `Titulo ${prevState.length + 1}`,
        subtitle: `Subtitulo ${prevState.length + 1}`,
        likes: 30,
        read: false,
      },
    ]);
  }

  const handleTroggleRead = (postId) => {
    console.log(postId);
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, read: !post.read } : post,
      ),
    );
  };

  function handleRemovePost(postId) {
    setPosts((prevState) => prevState.filter((post) => post.id !== postId));
  }

  return (
    <>
      <button onClick={handleRefresh}>Adicionar</button>
      {posts.map((post) => (
        <Post
          key={post.id}
          onRemove={handleRemovePost}
          post={post}
          onToggleRead={handleTroggleRead}
        />
      ))}
    </>
  );
}
