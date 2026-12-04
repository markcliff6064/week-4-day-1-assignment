function MemberCard({ name, role, avatar, bio }) {
  return (
    <article className="member-card">
      <img src={avatar} alt={name} className="member-avatar" />
      <h3>{name}</h3>
      <p className="member-role">{role}</p>
      <p>{bio}</p>
    </article>
  );
}

export default MemberCard;
