import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <p className="eyebrow">404 ERROR</p>
      <h1>Page not found</h1>
      <p>The page or community you are looking for may have moved or may no longer exist.</p>
      <Link to="/" className="primary-button link-button">Return to communities</Link>
    </div>
  );
}
