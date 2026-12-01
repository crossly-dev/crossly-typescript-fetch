import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorthResponseInstantExit {
  available: boolean;
  bestBidCents?: number | null;
  shareOfMarkBps?: number | null;
  unitsAtBest: number;
  dealerBid: boolean;
  floorBps: number;
  reason?: string | null;
}

export function GetVaultMarketWorthResponseInstantExitFromJSON(json: any): GetVaultMarketWorthResponseInstantExit {
  return GetVaultMarketWorthResponseInstantExitFromJSONTyped(json, false);
}

export function GetVaultMarketWorthResponseInstantExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponseInstantExit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'shareOfMarkBps': !exists(json, 'shareOfMarkBps') ? undefined : json['shareOfMarkBps'],
    'unitsAtBest': json['unitsAtBest'],
    'dealerBid': json['dealerBid'],
    'floorBps': json['floorBps'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetVaultMarketWorthResponseInstantExitToJSON(value?: GetVaultMarketWorthResponseInstantExit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'bestBidCents': value.bestBidCents,
    'shareOfMarkBps': value.shareOfMarkBps,
    'unitsAtBest': value.unitsAtBest,
    'dealerBid': value.dealerBid,
    'floorBps': value.floorBps,
    'reason': value.reason,
  };
}

