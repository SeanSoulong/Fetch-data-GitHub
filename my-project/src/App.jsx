import useFetchData from "./useFetchData";
import UserCard from "./UserCard";
// API URL for fetching GitHub users
const url = "https://api.github.com/users";

const App = () => {
  const { isLoading, isError, users } = useFetchData(url);
  // Show loading message while fetching
  if (isLoading) {
    return <h2 className="loading">Loading...</h2>;
  }

  // Show error message if fetch fails
  if (isError) {
    return <h2 className="error">Error fetching data</h2>;
  }

  // Render list of user cards
  return (
    <div className="container">
      {users.map((user) => (
        // Spread operator passes all user properties to UserCard
        <UserCard {...user} key={user.id} />
      ))}
    </div>
  );
};

export default App;
