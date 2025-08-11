import React, { useEffect } from "react";
import axios from "axios";
const useFetchData = (url) => {
  // State for loading indicator
  const [isLoading, setIsLoading] = React.useState(true);

  // State for error handling
  const [isError, setIsError] = React.useState(false);

  // State to store fetched users
  const [users, setUser] = React.useState([]);

  // Fetch data from GitHub API when component loads
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Fetching data using axios
        const { data } = await axios(url);

        // Store fetched users in state
        setUser(data);
      } catch (error) {
        // If an error occurs, set error state
        setIsError(true);

        // Log error status if available
        if (error.response) {
          console.error(error.response.status);
        } else {
          console.error(error.message);
        }
      }

      // Stop loading after fetching
      setIsLoading(false);
    };

    fetchUsers();
  }, [url]);
  return { isLoading, isError, users };
};
export default useFetchData;
