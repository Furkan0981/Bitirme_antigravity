import { Company, DashboardStats } from '../types';
import companiesStatic from './companiesStatic.json';
import dashboardStatic from './dashboardStatic.json';

export let MOCK_COMPANIES: Company[] = companiesStatic as Company[];
export let MOCK_STATS: DashboardStats = dashboardStatic as DashboardStats;

export async function hydrateFromBackend() {
  // Option B overrides: We no longer fetch from a live backend server, it is statically baked into the JSON exports!
  // This guarantees instantaneous loads on Vercel.
  MOCK_COMPANIES = companiesStatic as Company[];
  MOCK_STATS = dashboardStatic as DashboardStats;
  return Promise.resolve();
}
