import { useMemo, useState, type FormEvent } from "react";
import CommunityCard from "../components/CommunityCard";
import { communities } from "../data/communities";

export default function CommunitiesPage() {
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const filteredCommunities = useMemo(() => {
    const query = submittedSearch.trim().toLowerCase();
    if (!query) return communities;
    return communities.filter((community) =>
      [community.name, community.category, community.description, community.location]
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [submittedSearch]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedSearch(search);
  }

  function clearSearch() {
    setSearch("");
    setSubmittedSearch("");
  }

  return (
    <section>
      <div className="page-intro">
        <p className="eyebrow">DISCOVER</p>
        <h1>Find your community</h1>
        <p className="page-subtitle">Connect with people who share your interests, goals, and experiences.</p>
      </div>

      <form className="search-form" onSubmit={handleSubmit} role="search">
        <label className="sr-only" htmlFor="community-search">Search communities</label>
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          id="community-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, topic, or location..."
        />
        <button type="submit" className="primary-button">Search</button>
        {submittedSearch && <button type="button" className="clear-button" onClick={clearSearch}>Clear</button>}
      </form>

      <div className="section-heading">
        <div>
          <h2>Communities</h2>
          <p>{filteredCommunities.length} {filteredCommunities.length === 1 ? "community" : "communities"} found</p>
        </div>
      </div>

      {filteredCommunities.length > 0 ? (
        <div className="community-grid">
          {filteredCommunities.map((community) => (
            <CommunityCard key={community.id} community={community} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">⌕</div>
          <h2>No communities found</h2>
          <p>Try a different name, topic, or location.</p>
          <button type="button" className="secondary-button" onClick={clearSearch}>Show all communities</button>
        </div>
      )}
    </section>
  );
}
