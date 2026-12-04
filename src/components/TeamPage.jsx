import MemberCard from './MemberCard';

function TeamPage({ members }) {
  return (
    <div>
      {/* members.length tells us how many people are in the array. */}
      <h2>Our Team ({members.length} team members)</h2>

      <div className="team-grid">
        {/* map() repeats MemberCard for every team member. */}
        {members.map((member) => (
          <MemberCard
            key={member.name}
            name={member.name}
            role={member.role}
            avatar={member.avatar}
            bio={member.bio}
          />
        ))}
      </div>
    </div>
  );
}

export default TeamPage;
