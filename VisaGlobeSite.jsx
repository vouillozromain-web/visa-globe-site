import React, { useState } from "react";
import Globe from "react-globe.gl";
import countries from "./countries.json";

export default function VisaGlobeSite() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [originCountry, setOriginCountry] = useState("France");
  const [search, setSearch] = useState("");

  const handleCountryClick = (country) => {
    setSelectedCountry(country.properties.ADMIN);
  };

  const filteredCountries = Object.keys(countries[originCountry] || {}).filter((dest) =>
    dest.toLowerCase().includes(search.toLowerCase())
  );

  const visaInfo = selectedCountry
    ? countries[originCountry]?.[selectedCountry] || null
    : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      <div className="h-[500px]">
        <Globe
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
          backgroundColor="rgba(0,0,0,0)"
          onGlobeClick={({ properties }) => handleCountryClick({ properties })}
          polygonsData={[]}
        />
      </div>

      <div>
        <div className="mb-4">
          <label className="block mb-2 font-bold">Your Origin Country:</label>
          <input
            value={originCountry}
            onChange={(e) => setOriginCountry(e.target.value)}
            placeholder="e.g., France"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-bold">Search Destination:</label>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="e.g., Japan"
          />
        </div>

        {filteredCountries.map((country) => (
          <div
            key={country}
            className="mb-2 p-4 border rounded cursor-pointer hover:shadow-xl"
            onClick={() => setSelectedCountry(country)}
          >
            <h3 className="font-semibold text-lg">{country}</h3>
            <p>Visa Required: {countries[originCountry][country].visa_required ? "Yes" : "No"}</p>
            <p>Price (USD): {countries[originCountry][country].price_usd}</p>
            <p>Stay Duration: {countries[originCountry][country].stay_duration}</p>
          </div>
        ))}

        {!filteredCountries.length && (
          <p className="text-gray-500">No destinations found.</p>
        )}
      </div>
    </div>
  );
}
