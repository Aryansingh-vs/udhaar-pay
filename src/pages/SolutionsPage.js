import SectionTitle from '../components/SectionTitle';
import { WhatsappFlowIllustration } from '../components/Illustrations';

const groups = [
  {
    audience: 'Retailers',
    points: [
      'Create and settle credit entries in seconds',
      'Flag overdue accounts before they become risky',
      'Send reminder campaigns by customer segment'
    ]
  },
  {
    audience: 'Customers',
    points: [
      'Get transparent outstanding amount updates',
      'Pay from reminder links without negotiation friction',
      'Build a stronger Trust Score with on-time payments'
    ]
  },
  {
    audience: 'Wholesalers',
    points: [
      'Monitor retailer credit health using Trust Score trends',
      'Reduce bad debt risk in distribution networks',
      'Track regional due cycles for better cash planning'
    ]
  }
];

function SolutionsPage() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          tag="Solutions"
          title="Designed for every participant in the udhaar ecosystem"
          subtitle="UdhaarPay aligns incentives across retailers, customers, and wholesalers so credit flows smoothly."
        />
        <div className="audience-grid">
          {groups.map((group) => (
            <article className="audience-card" key={group.audience}>
              <h3>{group.audience}</h3>
              <ul>
                {group.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="solution-flow-box">
          <WhatsappFlowIllustration />
          <p>
            Campaign setup lets retailers automate reminders by due date, amount slab, and trust score bracket.
          </p>
        </div>
      </div>
    </section>
  );
}

export default SolutionsPage;
