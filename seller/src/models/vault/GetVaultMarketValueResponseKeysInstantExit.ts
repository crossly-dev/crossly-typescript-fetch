import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketValueResponseKeysInstantExit {
  bestBidCents?: number | null;
  shareOfMarkBps?: number | null;
  available: boolean;
  reason?: string | null;
}

export function GetVaultMarketValueResponseKeysInstantExitFromJSON(json: any): GetVaultMarketValueResponseKeysInstantExit {
  return GetVaultMarketValueResponseKeysInstantExitFromJSONTyped(json, false);
}

export function GetVaultMarketValueResponseKeysInstantExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValueResponseKeysInstantExit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'shareOfMarkBps': !exists(json, 'shareOfMarkBps') ? undefined : json['shareOfMarkBps'],
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetVaultMarketValueResponseKeysInstantExitToJSON(value?: GetVaultMarketValueResponseKeysInstantExit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bestBidCents': value.bestBidCents,
    'shareOfMarkBps': value.shareOfMarkBps,
    'available': value.available,
    'reason': value.reason,
  };
}

