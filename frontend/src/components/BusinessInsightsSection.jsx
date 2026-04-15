function toArray(value) {
  if (!value) {
    return [];
  }
  if (Array.isArray(value)) {
    return value;
  }
  return Object.values(value);
}

function formatValue(value) {
  if (value == null) {
    return 'N/A';
  }
  if (typeof value === 'number') {
    return value.toLocaleString(undefined, { maximumFractionDigits: 2 });
  }
  if (typeof value === 'object') {
    return JSON.stringify(value);
  }
  return String(value);
}

function formatInsightItem(item) {
  if (typeof item === 'string') {
    return item;
  }
  if (!item || typeof item !== 'object') {
    return String(item ?? '');
  }

  const baseText = item.description || item.insight || item.problem || item.opportunity || '';
  const numericValue = item.value;

  if (baseText && numericValue != null) {
    const valueText = typeof numericValue === 'number'
      ? numericValue.toLocaleString(undefined, { maximumFractionDigits: 2 })
      : String(numericValue);
    return `${baseText} (Value: ${valueText})`;
  }

  if (baseText) {
    return baseText;
  }

  return Object.entries(item)
    .map(([key, value]) => `${key}: ${typeof value === 'number' ? value.toLocaleString(undefined, { maximumFractionDigits: 2 }) : String(value)}`)
    .join(' | ');
}

export function BusinessInsightsSection({
  dashboard,
  detailQuestion,
  onDetailQuestionChange,
  onAskDetails,
  detailAnswer,
  detailLoading,
}) {

  const kpis = dashboard?.kpis?.kpis || {};
  const insights = toArray(dashboard?.insights?.insights);
  const problems = toArray(dashboard?.insights?.problems);
  const opportunities = toArray(dashboard?.insights?.opportunities);
  const strategies = toArray(dashboard?.strategies?.strategies);
  const strategicReport = dashboard?.strategic_report || {};
  const swot = strategicReport.swot || { strengths: [], weaknesses: [], opportunities: [], threats: [] };
  const scores = strategicReport.scores || {};

  const heroKpis = [
    { label: 'Total Revenue', value: kpis.total_revenue },
    { label: 'Total Orders', value: kpis.orders },
    { label: 'AOV', value: kpis.aov },
    { label: 'Customer Count', value: kpis.customer_count },
    { label: 'Repeat Purchase Rate', value: kpis.repeat_purchase_rate },
    { label: 'Late Delivery Rate', value: kpis.late_delivery_rate },
  ];

  return (
    <section className="insights-section">
      <div className="section-heading">
        <span className="section-tag">Step 2</span>
        <h2>KPIs, issues, and actionable opportunities</h2>
      </div>

      <div className="kpi-grid">
        {heroKpis.map((kpi) => (
          <article className="kpi-card" key={kpi.label}>
            <span>{kpi.label}</span>
            <strong>{formatValue(kpi.value)}</strong>
          </article>
        ))}
      </div>

      <div className="insight-columns">
        <InsightList title="Key Insights" items={insights} tone="insight" />
        <InsightList title="Detected Problems" items={problems} tone="problem" />
        <InsightList title="Growth Opportunities" items={opportunities} tone="opportunity" />
      </div>

      <div className="strategy-panel glass-panel">
        <h3>Recommended Strategies</h3>
        {strategies.length === 0 ? (
          <p className="results-empty">No strategies were generated yet.</p>
        ) : (
          <ul>
            {strategies.map((strategy, index) => {
              if (typeof strategy === 'string') {
                return <li key={`strategy-${index}`}>{strategy}</li>;
              }
              return (
                <li key={`strategy-${index}`}>
                  <strong>{strategy.strategy || 'Action'}</strong>
                  {strategy.references_insight ? <p>{strategy.references_insight}</p> : null}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="strategic-report-section">
        <div className="metrics-scorecard">
          <div className="score-card glass-panel">
            <span>Market Position</span>
            <div className="score-bar"><div className="score-fill" style={{width: `${(scores.market_position || 0) * 10}%`}}></div></div>
            <strong>{scores.market_position || 0}/10</strong>
          </div>
          <div className="score-card glass-panel">
            <span>Innovation</span>
            <div className="score-bar"><div className="score-fill" style={{width: `${(scores.innovation || 0) * 10}%`}}></div></div>
            <strong>{scores.innovation || 0}/10</strong>
          </div>
          <div className="score-card glass-panel">
            <span>Financial Strength</span>
            <div className="score-bar"><div className="score-fill" style={{width: `${(scores.financial_strength || 0) * 10}%`}}></div></div>
            <strong>{scores.financial_strength || 0}/10</strong>
          </div>
          <div className="score-card glass-panel">
            <span>Brand Health</span>
            <div className="score-bar"><div className="score-fill" style={{width: `${(scores.brand_health || 0) * 10}%`}}></div></div>
            <strong>{scores.brand_health || 0}/10</strong>
          </div>
        </div>

        <div className="swot-grid">
          <div className="swot-item swot-item--s glass-panel">
            <h4>Strengths</h4>
            <ul>{swot.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
          <div className="swot-item swot-item--w glass-panel">
            <h4>Weaknesses</h4>
            <ul>{swot.weaknesses.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
          <div className="swot-item swot-item--o glass-panel">
            <h4>Opportunities</h4>
            <ul>{swot.opportunities.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
          <div className="swot-item swot-item--t glass-panel">
            <h4>Threats</h4>
            <ul>{swot.threats.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
        </div>
      </div>

      <div className="insight-followup glass-panel">
        <h3>Ask for more details</h3>
        <form className="composer composer--modern" onSubmit={onAskDetails}>
          <textarea
            value={detailQuestion}
            onChange={(event) => onDetailQuestionChange(event.target.value)}
            rows={4}
            placeholder="Example: Why is retention low and what should we do in the next 30 days?"
          />
          <button type="submit" className="btn-primary" disabled={detailLoading || !detailQuestion.trim()}>
            {detailLoading ? 'Generating details...' : 'Ask for Details'}
          </button>
        </form>
        {detailAnswer ? <p className="insight-followup__answer">{detailAnswer}</p> : null}
      </div>
    </section>
  );
}

function InsightList({ title, items, tone }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <article className={`insight-card insight-card--${tone}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item, index) => {
          const content = formatInsightItem(item);
          return <li key={`${title}-${index}`}>{content}</li>;
        })}
      </ul>
    </article>
  );
}
