function HeroLedgerIllustration() {
  return (
    <svg viewBox="0 0 540 420" role="img" aria-label="Shopkeeper and customer ledger scene" className="illu-svg">
      <defs>
        <linearGradient id="heroCard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f4fffd" />
          <stop offset="100%" stopColor="#d8fbf2" />
        </linearGradient>
      </defs>
      <rect x="32" y="28" width="478" height="360" rx="24" fill="url(#heroCard)" stroke="#9ed7cb" />
      <rect x="70" y="82" width="250" height="220" rx="14" fill="#ffffff" stroke="#b8ded5" />
      <rect x="88" y="102" width="214" height="20" rx="8" fill="#e8f8f3" />
      <rect x="88" y="136" width="120" height="14" rx="6" fill="#cfeee5" />
      <rect x="88" y="162" width="190" height="12" rx="6" fill="#dbf3ee" />
      <rect x="88" y="188" width="168" height="12" rx="6" fill="#dbf3ee" />
      <rect x="88" y="214" width="198" height="12" rx="6" fill="#dbf3ee" />
      <rect x="88" y="240" width="150" height="12" rx="6" fill="#dbf3ee" />
      <circle cx="392" cy="186" r="60" fill="#0d9d89" />
      <circle cx="392" cy="160" r="24" fill="#f9d1a0" />
      <rect x="357" y="190" width="70" height="70" rx="20" fill="#105c68" />
      <circle cx="456" cy="246" r="36" fill="#f8bb72" />
      <circle cx="456" cy="230" r="14" fill="#f9d1a0" />
      <rect x="436" y="244" width="40" height="28" rx="10" fill="#0f7280" />
      <path d="M326 116h118" stroke="#8fd1c3" strokeWidth="10" strokeLinecap="round" />
      <path d="M326 140h90" stroke="#8fd1c3" strokeWidth="10" strokeLinecap="round" />
      <rect x="334" y="286" width="120" height="34" rx="12" fill="#ffffff" stroke="#87c9bb" />
      <text x="348" y="308" fill="#0b6f61" fontSize="16" fontWeight="700">Trust +12</text>
    </svg>
  );
}

function TrustScoreIllustration() {
  return (
    <svg viewBox="0 0 540 220" role="img" aria-label="Trust score meter" className="illu-svg">
      <rect x="20" y="24" width="500" height="172" rx="24" fill="#ffffff" stroke="#d4eaef" />
      <path d="M90 150 A120 120 0 0 1 450 150" fill="none" stroke="#dbedf2" strokeWidth="28" strokeLinecap="round" />
      <path d="M90 150 A120 120 0 0 1 390 78" fill="none" stroke="#08a687" strokeWidth="28" strokeLinecap="round" />
      <circle cx="390" cy="78" r="13" fill="#ffb44f" />
      <text x="228" y="132" fill="#0f2d32" fontSize="42" fontWeight="800">782</text>
      <text x="213" y="157" fill="#3b6a74" fontSize="16">Good Trust Score</text>
      <rect x="72" y="52" width="78" height="24" rx="10" fill="#e6faf5" />
      <text x="88" y="69" fill="#067d69" fontSize="12" fontWeight="700">LOW RISK</text>
      <rect x="404" y="52" width="74" height="24" rx="10" fill="#fff4e4" />
      <text x="418" y="69" fill="#b06f09" fontSize="12" fontWeight="700">RISING</text>
    </svg>
  );
}

function WhatsappFlowIllustration() {
  return (
    <svg viewBox="0 0 540 260" role="img" aria-label="WhatsApp reminder flow" className="illu-svg">
      <rect x="22" y="24" width="498" height="212" rx="22" fill="#ffffff" stroke="#cfe7de" />
      <rect x="52" y="72" width="130" height="118" rx="14" fill="#effaf4" stroke="#bee8d5" />
      <text x="73" y="110" fill="#116c5a" fontSize="14" fontWeight="700">Invoice Due</text>
      <text x="73" y="132" fill="#3f7a6d" fontSize="12">Rs 2,400</text>
      <rect x="208" y="64" width="122" height="134" rx="14" fill="#e4f5ff" stroke="#bcd9ed" />
      <circle cx="268" cy="102" r="24" fill="#1f9aff" />
      <text x="254" y="107" fill="#ffffff" fontSize="14" fontWeight="700">WA</text>
      <text x="226" y="148" fill="#2a5873" fontSize="12">Reminder Sent</text>
      <rect x="356" y="72" width="130" height="118" rx="14" fill="#fff6e6" stroke="#f0d8a8" />
      <text x="374" y="112" fill="#9b6a10" fontSize="14" fontWeight="700">Payment</text>
      <text x="376" y="135" fill="#916735" fontSize="12">Recorded</text>
      <path d="M182 129 H206" stroke="#7fbfae" strokeWidth="6" strokeLinecap="round" />
      <path d="M330 129 H356" stroke="#7fbfae" strokeWidth="6" strokeLinecap="round" />
      <polygon points="201,123 210,129 201,135" fill="#7fbfae" />
      <polygon points="351,123 360,129 351,135" fill="#7fbfae" />
    </svg>
  );
}

function RoleSpotlightIllustration({ role }) {
  const map = {
    customer: { label: 'Customer View', circle: '#fdb84d', shape: '#24505b' },
    retailer: { label: 'Retailer View', circle: '#2ac9a8', shape: '#1f5779' },
    wholesaler: { label: 'Wholesaler View', circle: '#6cb8ff', shape: '#2f4a69' }
  };
  const config = map[role] || map.retailer;

  return (
    <svg viewBox="0 0 360 220" role="img" aria-label={`${config.label} illustration`} className="illu-svg role-illu">
      <rect x="16" y="18" width="328" height="186" rx="22" fill="#ffffff" stroke="#d6e7ee" />
      <circle cx="92" cy="108" r="44" fill={config.circle} />
      <rect x="148" y="74" width="164" height="22" rx="9" fill="#e7f1f7" />
      <rect x="148" y="106" width="124" height="14" rx="7" fill="#e7f1f7" />
      <rect x="148" y="130" width="142" height="14" rx="7" fill="#e7f1f7" />
      <rect x="148" y="155" width="96" height="14" rx="7" fill="#e7f1f7" />
      <circle cx="92" cy="94" r="15" fill="#ffdcb4" />
      <rect x="73" y="110" width="38" height="28" rx="12" fill={config.shape} />
    </svg>
  );
}

function ModernHeroIllustration() {
  return (
    <svg viewBox="0 0 640 430" role="img" aria-label="UdhaarPay workflow dashboard" className="illu-svg">
      <defs>
        <linearGradient id="softFrame" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f1f9ff" />
        </linearGradient>
      </defs>
      <rect x="34" y="24" width="572" height="382" rx="28" fill="url(#softFrame)" stroke="#d6e6f2" />
      <rect x="62" y="62" width="224" height="308" rx="16" fill="#f8fbff" stroke="#dbe6f0" />
      <rect x="84" y="86" width="178" height="18" rx="9" fill="#dce9f6" />
      <rect x="84" y="116" width="118" height="12" rx="6" fill="#e6eef8" />
      <rect x="84" y="138" width="162" height="12" rx="6" fill="#e6eef8" />
      <rect x="84" y="160" width="136" height="12" rx="6" fill="#e6eef8" />
      <rect x="84" y="194" width="178" height="78" rx="12" fill="#ffffff" stroke="#dfe8f1" />
      <rect x="95" y="208" width="72" height="10" rx="5" fill="#cfe5f4" />
      <rect x="95" y="227" width="145" height="8" rx="4" fill="#e4edf6" />
      <rect x="95" y="242" width="120" height="8" rx="4" fill="#e4edf6" />
      <rect x="95" y="257" width="136" height="8" rx="4" fill="#e4edf6" />
      <rect x="312" y="62" width="266" height="134" rx="16" fill="#ffffff" stroke="#d7e5ef" />
      <rect x="334" y="85" width="110" height="14" rx="7" fill="#deedf8" />
      <rect x="334" y="110" width="222" height="10" rx="5" fill="#e7f1f9" />
      <rect x="334" y="128" width="210" height="10" rx="5" fill="#e7f1f9" />
      <rect x="334" y="146" width="160" height="10" rx="5" fill="#e7f1f9" />
      <rect x="312" y="214" width="266" height="156" rx="16" fill="#f8fdff" stroke="#d7e5ef" />
      <rect x="334" y="236" width="96" height="12" rx="6" fill="#d7ecdf" />
      <rect x="334" y="257" width="140" height="10" rx="5" fill="#e2f2e8" />
      <rect x="334" y="275" width="202" height="10" rx="5" fill="#e2f2e8" />
      <rect x="334" y="293" width="164" height="10" rx="5" fill="#e2f2e8" />
      <circle cx="534" cy="282" r="30" fill="#12a67f" />
      <path d="M521 282l9 9 16-17" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      <rect x="476" y="326" width="82" height="28" rx="12" fill="#ffffff" stroke="#d8e7f1" />
      <text x="492" y="345" fill="#22577a" fontSize="13" fontWeight="700">Paid</text>
    </svg>
  );
}

function ReminderRailIllustration() {
  return (
    <svg viewBox="0 0 560 260" role="img" aria-label="Reminder and payment journey" className="illu-svg">
      <rect x="20" y="28" width="520" height="204" rx="22" fill="#ffffff" stroke="#dce7f2" />
      <rect x="48" y="74" width="134" height="112" rx="14" fill="#f2f8ff" stroke="#d4e4f2" />
      <text x="66" y="112" fill="#2f4c63" fontSize="13" fontWeight="700">Bill Created</text>
      <text x="66" y="135" fill="#67839a" fontSize="12">Auto ledger entry</text>
      <rect x="214" y="74" width="134" height="112" rx="14" fill="#eefcf5" stroke="#cae9da" />
      <text x="238" y="112" fill="#1f7056" fontSize="13" fontWeight="700">Reminder Sent</text>
      <text x="231" y="135" fill="#4d8f79" fontSize="12">WhatsApp + Email</text>
      <rect x="380" y="74" width="134" height="112" rx="14" fill="#fff8ec" stroke="#f0dec0" />
      <text x="404" y="112" fill="#9b6d16" fontSize="13" fontWeight="700">Payment Done</text>
      <text x="411" y="135" fill="#9d8150" fontSize="12">Receipt synced</text>
      <path d="M182 130 H212" stroke="#8ca8c1" strokeWidth="6" strokeLinecap="round" />
      <polygon points="208,124 217,130 208,136" fill="#8ca8c1" />
      <path d="M348 130 H378" stroke="#8ca8c1" strokeWidth="6" strokeLinecap="round" />
      <polygon points="374,124 383,130 374,136" fill="#8ca8c1" />
    </svg>
  );
}

function CharacterTeamIllustration() {
  return (
    <svg viewBox="0 0 560 420" role="img" aria-label="Shopkeeper and customer characters" className="illu-svg">
      <rect x="34" y="24" width="492" height="360" rx="28" fill="#ffffff" stroke="#dbe8f2" />
      <ellipse cx="156" cy="352" rx="84" ry="16" fill="#e8f0f7" />
      <ellipse cx="404" cy="352" rx="84" ry="16" fill="#e8f0f7" />
      <circle cx="156" cy="132" r="36" fill="#ffd8b0" />
      <path d="M126 126c10-28 48-31 63-6 2-18-7-33-31-33-26 0-35 19-32 39z" fill="#23435d" />
      <rect x="116" y="174" width="82" height="110" rx="26" fill="#2a96d5" />
      <rect x="130" y="232" width="54" height="54" rx="18" fill="#1f7eb4" />
      <rect x="108" y="182" width="14" height="86" rx="7" fill="#ffd8b0" />
      <rect x="191" y="182" width="14" height="86" rx="7" fill="#ffd8b0" />
      <rect x="124" y="286" width="24" height="56" rx="10" fill="#23435d" />
      <rect x="168" y="286" width="24" height="56" rx="10" fill="#23435d" />

      <circle cx="404" cy="132" r="36" fill="#ffd8b0" />
      <path d="M372 124c7-22 44-36 63-11 4-17-6-32-29-33-24-1-35 16-34 44z" fill="#3d2d3a" />
      <rect x="362" y="174" width="86" height="110" rx="26" fill="#11a774" />
      <rect x="378" y="232" width="54" height="54" rx="18" fill="#0e8f63" />
      <rect x="354" y="182" width="14" height="86" rx="7" fill="#ffd8b0" />
      <rect x="448" y="182" width="14" height="86" rx="7" fill="#ffd8b0" />
      <rect x="370" y="286" width="24" height="56" rx="10" fill="#3d2d3a" />
      <rect x="414" y="286" width="24" height="56" rx="10" fill="#3d2d3a" />

      <rect x="228" y="98" width="104" height="172" rx="18" fill="#f7fbff" stroke="#cfe0ed" />
      <rect x="244" y="118" width="72" height="14" rx="7" fill="#dbe8f2" />
      <rect x="244" y="144" width="58" height="10" rx="5" fill="#e5eef5" />
      <rect x="244" y="162" width="78" height="10" rx="5" fill="#e5eef5" />
      <rect x="244" y="180" width="68" height="10" rx="5" fill="#e5eef5" />
      <rect x="244" y="208" width="72" height="32" rx="12" fill="#e8fff6" stroke="#bde8d6" />
      <text x="258" y="229" fill="#0b8d61" fontSize="14" fontWeight="700">Paid</text>
    </svg>
  );
}

function PhoneMockupIllustration() {
  return (
    <svg viewBox="0 0 320 500" role="img" aria-label="Udhaar Pay mobile app preview" className="illu-svg">
      <rect x="44" y="18" width="232" height="464" rx="34" fill="#0f172a" />
      <rect x="54" y="34" width="212" height="432" rx="26" fill="#f8fbff" />
      <rect x="128" y="26" width="66" height="8" rx="4" fill="#24334b" />
      <rect x="72" y="64" width="176" height="94" rx="16" fill="#e8efff" />
      <rect x="88" y="82" width="98" height="12" rx="6" fill="#6f8ce6" />
      <rect x="88" y="102" width="72" height="8" rx="4" fill="#9db3f5" />
      <rect x="88" y="117" width="120" height="8" rx="4" fill="#a7bcfb" />
      <rect x="72" y="176" width="176" height="64" rx="14" fill="#ffffff" stroke="#dbe7ff" />
      <rect x="84" y="194" width="70" height="10" rx="5" fill="#d4e2ff" />
      <rect x="84" y="213" width="128" height="8" rx="4" fill="#e5edff" />
      <rect x="72" y="254" width="176" height="64" rx="14" fill="#ffffff" stroke="#dbe7ff" />
      <rect x="84" y="272" width="64" height="10" rx="5" fill="#d4f5e2" />
      <rect x="84" y="291" width="126" height="8" rx="4" fill="#e8f8ef" />
      <rect x="72" y="332" width="176" height="104" rx="14" fill="#ffffff" stroke="#dbe7ff" />
      <circle cx="112" cy="368" r="24" fill="#e8efff" />
      <rect x="146" y="356" width="84" height="10" rx="5" fill="#d7e5ff" />
      <rect x="146" y="374" width="70" height="8" rx="4" fill="#e5edff" />
      <rect x="146" y="390" width="84" height="8" rx="4" fill="#e5edff" />
    </svg>
  );
}

export {
  HeroLedgerIllustration,
  TrustScoreIllustration,
  WhatsappFlowIllustration,
  RoleSpotlightIllustration,
  ModernHeroIllustration,
  ReminderRailIllustration,
  CharacterTeamIllustration,
  PhoneMockupIllustration
};
