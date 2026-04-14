const app = document.getElementById('app');
const root = ReactDOM.createRoot(app);
root.render(<EditProfile />);

function EditProfile() {
  const [isEditing, setIsEditing] = React.useState(false);
  const [firstName, setFirstName] = React.useState('Jane');
  const [lastName, setLastName] = React.useState('Jacobs');

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      setIsEditing(!isEditing);
    }}>
      <label>
        First name:
        {isEditing ? (
          <input 
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        ) : (
          <b>{firstName}</b>
        )}
      </label>
      <label>
        Last name:
        {isEditing ? (
          <input 
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        ) : (
          <b>{lastName}</b>
        )}
      </label>
      <button type="submit">
        {isEditing ? 'Save Profile' : 'Edit Profile'}
      </button>
      <p><i>Hello, {firstName} {lastName}!</i></p>
    </form>
  );
}
