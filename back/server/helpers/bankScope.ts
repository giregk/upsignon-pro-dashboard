// Builds the SQL condition restricting a query to the banks the current route is allowed to see:
// - superadmin page: all banks (no condition)
// - reseller page (bank group): all the banks of the reseller
// - bank page: the bank only
// The needed value is pushed in `params`, and the returned condition references it.
// Returns an empty string when there is no restriction, otherwise ` AND <condition>`.
export const andBankScope = (
  req: any,
  isSuperadminPage: boolean,
  bankIdColumn: string,
  params: any[],
): string => {
  if (isSuperadminPage) return '';
  if (req.proxyParamsResellerId) {
    params.push(req.proxyParamsResellerId);
    return ` AND ${bankIdColumn} IN (SELECT id FROM banks WHERE reseller_id=$${params.length})`;
  }
  params.push(req.proxyParamsBankId);
  return ` AND ${bankIdColumn}=$${params.length}`;
};

export const isResellerRequest = (req: any): boolean => !!req.proxyParamsResellerId;
