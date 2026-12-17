import { beforeEach, describe, expect, it, vi } from 'vitest';
import axiosInstance from './axiosinstance';
import { fetchSiteDrill, fetchSitePerformance } from './groupedDashboard';

vi.mock('./axiosinstance', () => ({
  default: {
    get: vi.fn().mockResolvedValue({ data: {} }),
  },
}));

describe('grouped dashboard API params', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('includes the selected group on dashboard requests', async () => {
    await fetchSitePerformance({ group_id: 'West', role: 'ceo' });

    expect(axiosInstance.get).toHaveBeenCalledWith(
      '/api/v1/grouped_dashboard/site_performance.json',
      { params: { group_id: 'West', role: 'ceo' } },
    );
  });

  it('includes the selected group on drill requests', async () => {
    await fetchSiteDrill({ group_id: 'West', role: 'ceo', site_id: 12 });

    expect(axiosInstance.get).toHaveBeenCalledWith(
      '/api/v1/grouped_dashboard/site_drill.json',
      { params: { group_id: 'West', role: 'ceo', site_id: '12' } },
    );
  });
});
