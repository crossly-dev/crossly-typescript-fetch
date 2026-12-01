import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketInstantExitResponseQuoteLevels,
  CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON,
  CreateVaultMarketInstantExitResponseQuoteLevelsFromJSONTyped,
  CreateVaultMarketInstantExitResponseQuoteLevelsToJSON,
} from './CreateVaultMarketInstantExitResponseQuoteLevels.ts';

export interface CreateVaultMarketInstantExitResponseQuote {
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
  levels: Array<CreateVaultMarketInstantExitResponseQuoteLevels>;
  /**
   * The lowest share of the mark this key's Instant Exit sells at (its tier's band).
   */
  floorBps: number;
  available: boolean;
  reason?: string | null;
}

export function CreateVaultMarketInstantExitResponseQuoteFromJSON(json: any): CreateVaultMarketInstantExitResponseQuote {
  return CreateVaultMarketInstantExitResponseQuoteFromJSONTyped(json, false);
}

export function CreateVaultMarketInstantExitResponseQuoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketInstantExitResponseQuote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'unitsAtBest': json['unitsAtBest'],
    'shareOfMarkBps': !exists(json, 'shareOfMarkBps') ? undefined : json['shareOfMarkBps'],
    'dealerBid': json['dealerBid'],
    'committedDealers': json['committedDealers'],
    'levels': ((json['levels'] as Array<any>).map(CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON)),
    'floorBps': json['floorBps'],
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateVaultMarketInstantExitResponseQuoteToJSON(value?: CreateVaultMarketInstantExitResponseQuote | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'bestBidCents': value.bestBidCents,
    'unitsAtBest': value.unitsAtBest,
    'shareOfMarkBps': value.shareOfMarkBps,
    'dealerBid': value.dealerBid,
    'committedDealers': value.committedDealers,
    'levels': ((value.levels as Array<any>).map(CreateVaultMarketInstantExitResponseQuoteLevelsToJSON)),
    'floorBps': value.floorBps,
    'available': value.available,
    'reason': value.reason,
  };
}

