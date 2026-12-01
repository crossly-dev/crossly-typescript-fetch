import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketInstantExitResponseLevels,
  GetBuyerVaultMarketInstantExitResponseLevelsFromJSON,
  GetBuyerVaultMarketInstantExitResponseLevelsFromJSONTyped,
  GetBuyerVaultMarketInstantExitResponseLevelsToJSON,
} from './GetBuyerVaultMarketInstantExitResponseLevels.ts';

export interface GetBuyerVaultMarketInstantExitResponse {
  available: boolean;
  reason?: string | null;
  bookKey: string;
  markCents?: number | null;
  bestBidCents?: number | null;
  /**
   * Units bid at the best price (how many can go at once).
   */
  unitsAtBest: number;
  shareOfMarkBps?: number | null;
  /**
   * A verified dealer's standing bid is at the best price.
   */
  dealerBid: boolean;
  /**
   * Dealers keeping an Instant Exit band on this key right now.
   */
  committedDealers: number;
  levels: Array<GetBuyerVaultMarketInstantExitResponseLevels>;
  /**
   * The lowest share of the mark this key's Instant Exit sells at (its tier's band).
   */
  floorBps: number;
  vaultItemId: string;
}

export function GetBuyerVaultMarketInstantExitResponseFromJSON(json: any): GetBuyerVaultMarketInstantExitResponse {
  return GetBuyerVaultMarketInstantExitResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketInstantExitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketInstantExitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'bookKey': json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'unitsAtBest': json['unitsAtBest'],
    'shareOfMarkBps': !exists(json, 'shareOfMarkBps') ? undefined : json['shareOfMarkBps'],
    'dealerBid': json['dealerBid'],
    'committedDealers': json['committedDealers'],
    'levels': ((json['levels'] as Array<any>).map(GetBuyerVaultMarketInstantExitResponseLevelsFromJSON)),
    'floorBps': json['floorBps'],
    'vaultItemId': json['vaultItemId'],
  };
}

export function GetBuyerVaultMarketInstantExitResponseToJSON(value?: GetBuyerVaultMarketInstantExitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'bestBidCents': value.bestBidCents,
    'unitsAtBest': value.unitsAtBest,
    'shareOfMarkBps': value.shareOfMarkBps,
    'dealerBid': value.dealerBid,
    'committedDealers': value.committedDealers,
    'levels': ((value.levels as Array<any>).map(GetBuyerVaultMarketInstantExitResponseLevelsToJSON)),
    'floorBps': value.floorBps,
    'vaultItemId': value.vaultItemId,
  };
}

