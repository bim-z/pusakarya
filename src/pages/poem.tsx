import { Link, useParams } from "react-router-dom";
import { poems } from "../load";

export function Poem() {
  const { id = "" } = useParams();
  const item = poems.find((poem) => poem.id === id);

  return (
    <section className="page poem">
      <div className="back">
        <Link to="/" className="link" viewTransition>
          Back to poems
        </Link>
      </div>

      {!item && <p className="state error">Poem not found.</p>}

      {item && (
        <article className="sheet">
          <p className="eyebrow">Poem</p>
          <h1 className="title poem-title" style={{ viewTransitionName: `poem-${item.id}` }}>
            {item.title}
          </h1>
          <div className="body">{item.body}</div>
        </article>
      )}
    </section>
  );
}
