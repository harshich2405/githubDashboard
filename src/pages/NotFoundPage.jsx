import { Link } from "react-router";
import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <section className="not-found-page">
      <h2>404: Page Not Found</h2>

      <p>
        The page you're looking for doesn't exist.
      </p>

      <Link to="/" className="back-home-btn">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFoundPage;