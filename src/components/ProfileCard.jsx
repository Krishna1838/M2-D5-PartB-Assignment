function ProfileCard({ name, email, designation, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} width="80" />
      <h3>{name}</h3>
      <p>{designation}</p>
      <p>{email}</p>
    </div>
  );
}

export default ProfileCard;