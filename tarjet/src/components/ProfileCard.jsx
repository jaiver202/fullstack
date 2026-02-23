import React from 'react';
import './ProfileCard.css';
import { FiUser, FiImage } from "react-icons/fi";


const ProfileCard = ({ name, role, followers, posts, imageUrl, isVerified }) => {
  return (
    <div className="card-container">
      <div className="image-wrapper">
        <img src={imageUrl} alt={name} className="profile-img" />
      </div>
      
      <div className="card-content">
        <div className="name-row">
          <h2 className="name">{name}</h2>
          {isVerified && <span className="verified-badge">✔</span>}
        </div>
        
        <p className="description">{role}</p>
        
        <div className="card-footer">
          <div className="stats">
           <FiUser className="icon" /> {followers}
           <FiImage className="icon" /> {posts}
          </div>
          <button className="follow-btn">Follow +</button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;