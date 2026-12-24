import { Link } from "react-router-dom";
import type { Community } from "../data/communities";

interface CommunityCardProps {
  community: Community;
}

export default function CommunityCard({ community }: CommunityCardProps) {
  return (
    <article className="community-card">
      <div className="community-card-top">
        <div className="community-avatar" aria-hidden="true">{community.initials}</div>
        <span className="category-pill">{community.category}</span>
      </div>
      <h2>{community.name}</h2>
      <p className="community-description">{community.description}</p>
      <div className="community-meta">
        <span>⌖ {community.location}</span>
        <span>{community.members.toLocaleString()} members</span>
      </div>
      <Link className="text-link" to={`/communities/${community.id}`}>
        View community <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
