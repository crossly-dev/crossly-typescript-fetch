import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketFollowSharingResponseSince {
  deposits?: string | null;
  sales?: string | null;
  hallLoans?: string | null;
  orders?: string | null;
  leaderboard?: string | null;
}

export function GetVaultMarketFollowSharingResponseSinceFromJSON(json: any): GetVaultMarketFollowSharingResponseSince {
  return GetVaultMarketFollowSharingResponseSinceFromJSONTyped(json, false);
}

export function GetVaultMarketFollowSharingResponseSinceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFollowSharingResponseSince {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deposits': !exists(json, 'deposits') ? undefined : json['deposits'],
    'sales': !exists(json, 'sales') ? undefined : json['sales'],
    'hallLoans': !exists(json, 'hallLoans') ? undefined : json['hallLoans'],
    'orders': !exists(json, 'orders') ? undefined : json['orders'],
    'leaderboard': !exists(json, 'leaderboard') ? undefined : json['leaderboard'],
  };
}

export function GetVaultMarketFollowSharingResponseSinceToJSON(value?: GetVaultMarketFollowSharingResponseSince | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deposits': value.deposits,
    'sales': value.sales,
    'hallLoans': value.hallLoans,
    'orders': value.orders,
    'leaderboard': value.leaderboard,
  };
}

