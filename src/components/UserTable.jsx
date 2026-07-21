import { Link } from "react-router-dom";

function UserTable({ users }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow">
      <table className="min-w-full">
        <thead className="bg-indigo-600 text-white">
          <tr>
            <th className="px-4 py-4 text-left">ID</th>
            <th className="px-4 py-4 text-left">Name</th>
            <th className="px-4 py-4 text-left">Username</th>
            <th className="px-4 py-4 text-left">Email</th>
            <th className="px-4 py-4 text-left">Phone</th>
            <th className="px-4 py-4 text-left">Website</th>
            <th className="px-4 py-4 text-left">Company</th>
            <th className="px-4 py-4 text-left">City</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="border-b hover:bg-indigo-50"
            >
              <td className="px-4 py-4">
                {user.id}
              </td>

              <td className="px-4 py-4 font-semibold">
                <Link
                  to={`/users/${user.id}`}
                  className="text-indigo-600 hover:underline"
                >
                  {user.name}
                </Link>
              </td>

              <td className="px-4 py-4">
                {user.username}
              </td>

              <td className="px-4 py-4">
                {user.email}
              </td>

              <td className="px-4 py-4">
                {user.phone}
              </td>

              <td className="px-4 py-4">
                {user.website}
              </td>

              <td className="px-4 py-4">
                {user.company.name}
              </td>

              <td className="px-4 py-4">
                {user.address.city}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;