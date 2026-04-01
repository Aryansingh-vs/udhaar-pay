import { getCreditStatus } from '../../utils/creditScore';

function CreditBadge({ score }) {
  const status = getCreditStatus(score);
  return <span className={`credit-badge ${status.className}`}>{status.label}</span>;
}

export default CreditBadge;
