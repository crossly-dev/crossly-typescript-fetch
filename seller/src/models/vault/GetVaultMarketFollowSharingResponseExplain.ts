import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketFollowSharingResponseExplain {
  sales: string;
  orders: string;
  leaderboard: string;
  deposits: string;
  hallLoans: string;
}

export function GetVaultMarketFollowSharingResponseExplainFromJSON(json: any): GetVaultMarketFollowSharingResponseExplain {
  return GetVaultMarketFollowSharingResponseExplainFromJSONTyped(json, false);
}

export function GetVaultMarketFollowSharingResponseExplainFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFollowSharingResponseExplain {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales': json['sales'],
    'orders': json['orders'],
    'leaderboard': json['leaderboard'],
    'deposits': json['deposits'],
    'hallLoans': json['hallLoans'],
  };
}

export function GetVaultMarketFollowSharingResponseExplainToJSON(value?: GetVaultMarketFollowSharingResponseExplain | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales': value.sales,
    'orders': value.orders,
    'leaderboard': value.leaderboard,
    'deposits': value.deposits,
    'hallLoans': value.hallLoans,
  };
}

