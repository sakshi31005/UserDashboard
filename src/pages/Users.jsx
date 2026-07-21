import { useState } from "react";

import useUsers from "../hooks/UseUser";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import UserTable from "../components/UserTable";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";

function Users() {
  const { users, loading, error, retry } = useUsers();

  const [search, setSearch] = useState("");

  const [city, setCity] = useState("");

  const [company, setCompany] = useState("");

  const [domain, setDomain] = useState("");

  const [sortBy, setSortBy] = useState("id");

  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 5;

  const cities = [...new Set(users.map((user) => user.address.city))];

  const companies = [...new Set(users.map((user) => user.company.name))];

  // Domains
  const domains = [
    ...new Set(
      users.map((user) => {
        return user.website.split(".").slice(-1)[0];
      }),
    ),
  ];

  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      user.name.toLowerCase().includes(searchText) ||
      user.username.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText) ||
      user.company.name.toLowerCase().includes(searchText);

    const matchesCity = city === "" || user.address.city === city;

    const matchesCompany = company === "" || user.company.name === company;

    const matchesDomain = domain === "" || user.website.endsWith(domain);

    return matchesSearch && matchesCity && matchesCompany && matchesDomain;
  });

  
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortBy === "id") {
      return a.id - b.id;
    }

    if (sortBy === "name-asc") {
      return a.name.localeCompare(b.name);
    }

    if (sortBy === "name-desc") {
      return b.name.localeCompare(a.name);
    }

    if (sortBy === "username") {
      return a.username.localeCompare(b.username);
    }

    if (sortBy === "company") {
      return a.company.name.localeCompare(b.company.name);
    }

    if (sortBy === "city") {
      return a.address.city.localeCompare(b.address.city);
    }

    return 0;
  });


  const totalPages = Math.ceil(sortedUsers.length / usersPerPage);

  const lastIndex = currentPage * usersPerPage;

  const firstIndex = lastIndex - usersPerPage;

  const currentUsers = sortedUsers.slice(firstIndex, lastIndex);

  // Loading
  if (loading) {
    return <Loader />;
  }

  // Error
  if (error) {
    return <ErrorState error={error} retry={retry} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 ">User Management</h1>

          <p className="mt-2 text-gray-500">Manage and explore all users</p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar
            search={search}
            setSearch={(value) => {
              setSearch(value);
              setCurrentPage(1);
            }}
          />
        </div>

        {/* Filters */}
        <div className="mb-6">
          <Filters
            city={city}
            setCity={(value) => {
              setCity(value);
              setCurrentPage(1);
            }}
            company={company}
            setCompany={(value) => {
              setCompany(value);
              setCurrentPage(1);
            }}
            domain={domain}
            setDomain={(value) => {
              setDomain(value);
              setCurrentPage(1);
            }}
            cities={cities}
            companies={companies}
            domains={domains}
          />
        </div>

        {/* Sort */}
        <div className="mb-6">
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-xl border border-gray-300 bg-white px-4 py-3"
          >
            <option value="id">Sort by ID</option>

            <option value="name-asc">Name A-Z</option>

            <option value="name-desc">Name Z-A</option>

            <option value="username">Username</option>

            <option value="company">Company</option>

            <option value="city">City</option>
          </select>
        </div>

        {/* User Table */}
        {currentUsers.length === 0 ? (
          <EmptyState />
        ) : (
          <UserTable users={currentUsers} />
        )}

      
        {totalPages > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
}

export default Users;
