import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getUser() {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
      );

      const data = await response.json();

      setUser(data);

      setLoading(false);
    }

    getUser();
  }, [id]);

  if (loading) {
    return <div className="p-10 text-center">Loading user details...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-6 inline-block text-indigo-600 hover:underline"
        >
          ← Back to Users
        </Link>

        <div className="rounded-2xl bg-white p-8 shadow-xl">
          <h1 className="mb-8 text-3xl font-bold text-gray-800">{user.name}</h1>

          {/* Basic Information */}
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-bold text-indigo-600">
              Basic Information
            </h2>

            <p>
              <strong>Username:</strong> {user.username}
            </p>

            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <p>
              <strong>Phone:</strong> {user.phone}
            </p>

            <p>
              <strong>Website:</strong> {user.website}
            </p>
          </div>

          {/* Address */}
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-bold text-indigo-600">Address</h2>

            <p>
              {user.address.street}, {user.address.suite}
            </p>

            <p>
              {user.address.city}, {user.address.zipcode}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="mb-4 text-xl font-bold text-indigo-600">Location</h2>

            <p>Latitude: {user.address.geo.lat}</p>

            <p>Longitude: {user.address.geo.lng}</p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-bold text-indigo-600">Company</h2>

            <p>
              <strong>Name:</strong> {user.company.name}
            </p>

            <p>
              <strong>Catch Phrase:</strong> {user.company.catchPhrase}
            </p>

            <p>
              <strong>Business:</strong> {user.company.bs}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
