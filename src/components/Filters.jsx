function Filters({
  city,
  setCity,
  company,
  setCompany,
  domain,
  setDomain,
  cities,
  companies,
  domains,
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* City Filter */}
      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
      >
        <option value="">All Cities</option>

        {cities.map((cityName) => (
          <option key={cityName} value={cityName}>
            {cityName}
          </option>
        ))}
      </select>

      {/* Company Filter */}
      <select
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
      >
        <option value="">All Companies</option>

        {companies.map((companyName) => (
          <option key={companyName} value={companyName}>
            {companyName}
          </option>
        ))}
      </select>

      {/* Domain Filter */}
      <select
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
        className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
      >
        <option value="">All Domains</option>

        {domains.map((domainName) => (
          <option key={domainName} value={domainName}>
            {domainName}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filters;