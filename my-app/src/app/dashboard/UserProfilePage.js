
export function UserProfilePage({ params }) {
  return (
    <div className={styles.container}>
      <h1>User Profile</h1>
      <p>Viewing profile for: {params.username}</p>
    </div>
  );
}