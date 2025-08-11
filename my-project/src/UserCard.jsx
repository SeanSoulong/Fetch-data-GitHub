import React from "react";

const UserCard = ({ login, avatar_url, html_url }) => {
  return (
    <article className="user-card">
      <img src={avatar_url} alt={login} className="avatar" />
      <h3>{login}</h3>
      <a href={html_url} target="_blank" rel="noopener noreferrer">
        See Profile
      </a>
    </article>
  );
};

export default UserCard;
