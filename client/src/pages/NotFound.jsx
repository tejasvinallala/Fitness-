import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh", background: "#f8f9fa" }}
    >
      <div className="text-center">
        <h1 className="display-1 text-danger">404</h1>

        <h2>Page Not Found</h2>

        <p className="text-muted">
          Sorry, the page you are looking for doesn't exist.
        </p>

        <Link to="/dashboard" className="btn btn-primary">
          🏠 Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;