import React from "react";
import PropTypes, { number } from "prop-types";

export default function Post(props) {
  return (
    <>
      <article>
        <strong
          onClick={() => props.onToggleRead(props.post.id)}
          style={{ cursor: "pointer" }}
        >
          {props.post.read ? <s>{props.post.title}</s> : props.post.title}
        </strong>
        <br />
        <small>{props.post.subtitle}</small>
        <br />
        {props.post.likes / 2}
        <br />
        <button onClick={() => props.onRemove(props.post.id)}>Remover</button>
      </article>
    </>
  );
}

Post.propTypes = {
  onRemove: PropTypes.func.isRequired,
  post: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired,
    likes: PropTypes.number.isRequired,
    read: PropTypes.bool.isRequired,
  }).isRequired,
};
