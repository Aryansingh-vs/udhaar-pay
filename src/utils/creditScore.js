export function clampScore(value) {
  return Math.max(0, Math.min(1000, value));
}

export function getCreditScoreDelta(delayDays) {
  if (delayDays > 30) {
    return -20;
  }
  if (delayDays > 0) {
    return -10;
  }
  return 10;
}

export function getCreditStatus(score) {
  if (score >= 750) {
    return { label: 'Excellent', className: 'badge-excellent' };
  }
  if (score >= 500) {
    return { label: 'Good', className: 'badge-good' };
  }
  if (score >= 300) {
    return { label: 'Average', className: 'badge-average' };
  }
  if (score >= 100) {
    return { label: 'Risky', className: 'badge-risky' };
  }
  return { label: 'Danger', className: 'badge-danger' };
}
