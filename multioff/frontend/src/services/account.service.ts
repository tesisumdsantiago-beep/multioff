import api from "./api";

export const getAccountCredentials = async (accountId: number) => {
  const { data } = await api.get(
    `/accounts/${accountId}/credentials`
  );
  return data;
};
