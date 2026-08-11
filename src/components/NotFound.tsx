import "./styles/NotFound.css";
import { MdArrowBack } from "react-icons/md";

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>This page doesn't exist — or hasn't been built yet.</p>
      <a href="/" className="not-found-link" data-cursor="disable">
        <MdArrowBack /> Back to Home
      </a>
    </div>
  );
};

export default NotFound;