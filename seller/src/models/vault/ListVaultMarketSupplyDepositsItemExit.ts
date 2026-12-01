import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketSupplyDepositsItemExit {
  quality: string;
  asOf?: string | null;
  line: string;
  markCents?: number | null;
  bestBidCents?: number | null;
  /**
   * The best bid as a share of the mark (bps).
   */
  shareOfMarkBps?: number | null;
  available: boolean;
  reason?: string | null;
}

export function ListVaultMarketSupplyDepositsItemExitFromJSON(json: any): ListVaultMarketSupplyDepositsItemExit {
  return ListVaultMarketSupplyDepositsItemExitFromJSONTyped(json, false);
}

export function ListVaultMarketSupplyDepositsItemExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyDepositsItemExit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quality': json['quality'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'line': json['line'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'shareOfMarkBps': !exists(json, 'shareOfMarkBps') ? undefined : json['shareOfMarkBps'],
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function ListVaultMarketSupplyDepositsItemExitToJSON(value?: ListVaultMarketSupplyDepositsItemExit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quality': value.quality,
    'asOf': value.asOf,
    'line': value.line,
    'markCents': value.markCents,
    'bestBidCents': value.bestBidCents,
    'shareOfMarkBps': value.shareOfMarkBps,
    'available': value.available,
    'reason': value.reason,
  };
}

