import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketCreatorDashboardResponseRecent {
  cents: number;
  status: string;
  at: string;
  paidAt?: string | null;
}

export function GetVaultMarketCreatorDashboardResponseRecentFromJSON(json: any): GetVaultMarketCreatorDashboardResponseRecent {
  return GetVaultMarketCreatorDashboardResponseRecentFromJSONTyped(json, false);
}

export function GetVaultMarketCreatorDashboardResponseRecentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorDashboardResponseRecent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': json['cents'],
    'status': json['status'],
    'at': json['at'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
  };
}

export function GetVaultMarketCreatorDashboardResponseRecentToJSON(value?: GetVaultMarketCreatorDashboardResponseRecent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'status': value.status,
    'at': value.at,
    'paidAt': value.paidAt,
  };
}

