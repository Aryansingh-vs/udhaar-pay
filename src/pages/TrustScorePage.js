import SectionTitle from '../components/SectionTitle';
import { TrustScoreIllustration } from '../components/Illustrations';

const scoreBands = [
  { range: '800 - 900', grade: 'Excellent', insight: 'High repayment reliability, lower credit friction.' },
  { range: '650 - 799', grade: 'Good', insight: 'Healthy payment behavior with occasional delay.' },
  { range: '500 - 649', grade: 'Watchlist', insight: 'Require tighter reminder cadence and credit cap control.' },
  { range: 'Below 500', grade: 'High Risk', insight: 'Credit should be restricted until dues normalize.' }
];

function TrustScorePage() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          tag="Trust Score"
          title="Convert payment behavior into a practical credit intelligence system"
          subtitle="UdhaarPay updates Trust Score using repayment timing, overdue frequency, and settlement consistency."
        />

        <TrustScoreIllustration />

        <div className="trust-layout">
          <article className="trust-card">
            <h3>How Trust Score helps</h3>
            <p>
              Retailers can offer smarter credit limits, wholesalers can reduce default exposure,
              and customers gain better terms through consistent payment behavior.
            </p>
          </article>
          <div className="score-table-wrap">
            <table className="score-table">
              <thead>
                <tr>
                  <th>Score Band</th>
                  <th>Grade</th>
                  <th>Business Interpretation</th>
                </tr>
              </thead>
              <tbody>
                {scoreBands.map((band) => (
                  <tr key={band.range}>
                    <td>{band.range}</td>
                    <td>{band.grade}</td>
                    <td>{band.insight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustScorePage;
