import { api } from "@/services/axios";
import { DashboardPayload, DashboardResponse } from "../types";

export const fetchDashboardData = async (
  groupCompanyName: string,
  payload: DashboardPayload,
  isDealer: boolean,
): Promise<DashboardResponse> => {
  const endpoint = `/${groupCompanyName}/Dashboard`;
  const res = isDealer
    ? await api.post(`${endpoint}/V2`, payload)
    : await api.post(endpoint, { financial_year: payload.financial_year, month: payload.months[0] ?? "" });
  return res.data;
};
