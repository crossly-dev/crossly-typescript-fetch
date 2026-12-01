import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketFollowSharingResponseSharing {
  sales: boolean;
  orders: boolean;
  leaderboard: boolean;
  deposits: boolean;
  hallLoans: boolean;
}

export function GetVaultMarketFollowSharingResponseSharingFromJSON(json: any): GetVaultMarketFollowSharingResponseSharing {
  return GetVaultMarketFollowSharingResponseSharingFromJSONTyped(json, false);
}

export function GetVaultMarketFollowSharingResponseSharingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFollowSharingResponseSharing {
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

export function GetVaultMarketFollowSharingResponseSharingToJSON(value?: GetVaultMarketFollowSharingResponseSharing | null): any {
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

