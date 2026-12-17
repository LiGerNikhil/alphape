import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <section className="page-hero tight center">
      <div className="container">
        <h1>404 <em>Not found</em></h1>
        <p className="lead">The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-p">Back to Home</Link>
      </div>
    </section>
  );
}
