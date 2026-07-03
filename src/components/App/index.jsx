import React, { useState } from "react";
import Post from "../Post";
import PropTypes from "prop-types";

export default function App() {
  const [posts, setPosts] = useState([
    {
      id: Math.random(),
      title: "Titulo",
      subtitle: "Subtitulo",
      likes: 20,
      read: true,
    },
    {
      id: Math.random(),
      title: "Titulo 2",
      subtitle: "Subtitulo",
      likes: 10,
      read: false,
    },
    {
      id: Math.random(),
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

  function handleRemovePost(postId) {
    setPosts((prevState) => prevState.filter((post) => post.id !== postId));
    console.log(`Id Excluido:  ${postId}`);
  }

  return (
    <>
      <button onClick={handleRefresh}>Adicionar</button>
      {posts.map((post) => (
        <Post key={post.id} onRemove={handleRemovePost} post={post} />
      ))}
    </>
  );
}
