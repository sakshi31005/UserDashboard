import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";

function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getUsers() {
    try {
      setLoading(true);
      setError("");

      const data = await fetchUsers();

      setUsers(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  return {
    users,
    loading,
    error,
    retry: getUsers,
  };
}

export default useUsers;