import { useMemo, useState } from 'react';
import useDashboardData from '../hooks/useDashboardData';
import Sidebar from './components/Sidebar';
import TopControls from './components/TopControls';
import DashboardModule from './modules/DashboardModule';
import CustomersModule from './modules/CustomersModule';
import TransactionsModule from './modules/TransactionsModule';
import PaymentsModule from './modules/PaymentsModule';
import InvoicesModule from './modules/InvoicesModule';
import ReportsModule from './modules/ReportsModule';
import RemindersModule from './modules/RemindersModule';
import SettingsModule from './modules/SettingsModule';

function DashboardShell() {
  const { role, state, loading, error } = useDashboardData();
  const [activeSection, setActiveSection] = useState('Dashboard');

  const ActiveModule = useMemo(() => {
    switch (activeSection) {
      case 'Customers':
        return CustomersModule;
      case 'Transactions':
        return TransactionsModule;
      case 'Payments':
        return PaymentsModule;
      case 'Invoices':
        return InvoicesModule;
      case 'Reports':
        return ReportsModule;
      case 'Reminders':
        return RemindersModule;
      case 'Settings':
        return SettingsModule;
      default:
        return DashboardModule;
    }
  }, [activeSection]);

  return (
    <div className="dash-layout">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} role={role} profile={state.profile} />
      <main className="dash-main">
        {loading ? <p className="muted-line">Loading dashboard data from database...</p> : null}
        {error ? <p className="feedback-line">{error}</p> : null}
        <TopControls />
        <ActiveModule />
      </main>
    </div>
  );
}

export default DashboardShell;
