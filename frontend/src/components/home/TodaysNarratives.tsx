
import type { MarketNarrative } from "../../types/home";

interface TodaysNarrativesProps {
  narratives: MarketNarrative[];
}

function TodaysNarratives({
  narratives,
}: TodaysNarrativesProps) {
  return (
    <section className="content-panel narratives-panel">
      <div className="panel-heading">
        <div>
          <h3>Today's narratives</h3>
          <p>Stories shaping the market</p>
        </div>

        <button className="text-link">
          Market Buzz <span>→</span>
        </button>
      </div>

      <div className="narrative-list">
        {narratives.map((item) => (
          <article className="narrative-item" key={item.title}>
            <div className="narrative-meta">
              <span>{item.category}</span>
              <time>{item.time}</time>
            </div>

            <h4>{item.title}</h4>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TodaysNarratives;
