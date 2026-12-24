import { Link, useParams } from "react-router-dom";
import { getCommunityById } from "../data/communities";
import NotFoundPage from "./NotFoundPage";

export default function CommunityPage() {
  const { id } = useParams<{ id: string }>();
  const community = id ? getCommunityById(id) : undefined;

  if (!community) return <NotFoundPage />;

  return (
    <section>
      <Link className="back-link" to="/">← Back to communities</Link>
      <div className="detail-card">
        <div className="detail-header">
          <div className="community-avatar large" aria-hidden="true">{community.initials}</div>
          <span className="category-pill">{community.category}</span>
        </div>
        <p className="eyebrow">COMMUNITY PROFILE</p>
        <h1>{community.name}</h1>
        <p className="detail-description">{community.description}</p>
        <div className="detail-stats">
          <div><strong>{community.members.toLocaleString()}</strong><span>Members</span></div>
          <div><strong>{community.location}</strong><span>Location</span></div>
        </div>
        <div className="notice">
          <strong>Welcome to {community.name}</strong>
          <p>This is the community overview page. Membership and discussion features can be added in a later module.</p>
        </div>
      </div>
    </section>
  );
}
