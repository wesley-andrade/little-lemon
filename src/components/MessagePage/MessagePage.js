import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./MessagePage.css";

function MessagePage({ title, children }) {
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  return (
    <section className="message-page" aria-labelledby="message-title">
      <h1
        id="message-title"
        className="message-page__title"
        ref={titleRef}
        tabIndex={-1}
      >
        {title}
      </h1>
      <p>{children}</p>
      <Link to="/" className="message-page__link">
        Back to home
      </Link>
    </section>
  );
}

export default MessagePage;
