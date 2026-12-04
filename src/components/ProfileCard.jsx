function ProfileCard({ name, title, avatar, location }) {
  return (
    <div className="profile-card">
      <img className="profile-avatar" src={avatar} alt={name} />
      <div>
        <strong>{name}</strong>
        <p>{title}</p>
        <p>📍 {location}</p>
      </div>
    </div>
  );
}

export default ProfileCard;
