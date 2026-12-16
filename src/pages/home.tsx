import { Link } from "react-router-dom";
import { poems } from "../load";

export function Home() {
  return (
    <section className="page home">
      <div className="head">
        <p className="eyebrow">A small archive</p>
        <h1 className="title">Poems, written slowly.</h1>
        <p className="lead">
          A personal collection of poems. Read at an unhurried pace.
        </p>
      </div>

      <div className="block">
        <div className="block-head">
          <span>Poems</span>
          <span className="count">{poems.length}</span>
        </div>

        {poems.length === 0 && (
          <p className="state">No poems yet. The first one is still on its way.</p>
        )}
        {poems.length > 0 && (
          <ol className="list">
            {poems.map((item, index) => (
              <li key={item.id} className="row">
                <Link to={`/poem/${item.id}`} className="row-link" viewTransition>
                  <span className="num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="name" style={{ viewTransitionName: `poem-${item.id}` }}>
                    {item.title}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
