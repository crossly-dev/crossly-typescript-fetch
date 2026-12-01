import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketInstantExitResponseQuoteLevels,
  CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON,
  CreateVaultMarketInstantExitResponseQuoteLevelsFromJSONTyped,
  CreateVaultMarketInstantExitResponseQuoteLevelsToJSON,
} from './CreateVaultMarketInstantExitResponseQuoteLevels.ts';
import {
  CreateVaultMarketMmLpResponseKey,
  CreateVaultMarketMmLpResponseKeyFromJSON,
  CreateVaultMarketMmLpResponseKeyFromJSONTyped,
  CreateVaultMarketMmLpResponseKeyToJSON,
} from './CreateVaultMarketMmLpResponseKey.ts';
import {
  ListVaultMarketOffersItemInstantExit,
  ListVaultMarketOffersItemInstantExitFromJSON,
  ListVaultMarketOffersItemInstantExitFromJSONTyped,
  ListVaultMarketOffersItemInstantExitToJSON,
} from './ListVaultMarketOffersItemInstantExit.ts';

export interface ListVaultMarketOffersItem {
  bookKey: string;
  key?: CreateVaultMarketMmLpResponseKey | null;
  unitsHeld: number;
  markCents?: number | null;
  bestBidCents?: number | null;
  unitsAtBest: number;
  totalBidUnits: number;
  depth: Array<CreateVaultMarketInstantExitResponseQuoteLevels>;
  shareOfMarkBps?: number | null;
  dealerBid: boolean;
  committedDealers: number;
  alertCents?: number | null;
  muted: boolean;
  instantExit: ListVaultMarketOffersItemInstantExit;
}

export function ListVaultMarketOffersItemFromJSON(json: any): ListVaultMarketOffersItem {
  return ListVaultMarketOffersItemFromJSONTyped(json, false);
}

export function ListVaultMarketOffersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOffersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
    'unitsHeld': json['unitsHeld'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'unitsAtBest': json['unitsAtBest'],
    'totalBidUnits': json['totalBidUnits'],
    'depth': ((json['depth'] as Array<any>).map(CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON)),
    'shareOfMarkBps': !exists(json, 'shareOfMarkBps') ? undefined : json['shareOfMarkBps'],
    'dealerBid': json['dealerBid'],
    'committedDealers': json['committedDealers'],
    'alertCents': !exists(json, 'alertCents') ? undefined : json['alertCents'],
    'muted': json['muted'],
    'instantExit': ListVaultMarketOffersItemInstantExitFromJSON(json['instantExit']),
  };
}

export function ListVaultMarketOffersItemToJSON(value?: ListVaultMarketOffersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
    'unitsHeld': value.unitsHeld,
    'markCents': value.markCents,
    'bestBidCents': value.bestBidCents,
    'unitsAtBest': value.unitsAtBest,
    'totalBidUnits': value.totalBidUnits,
    'depth': ((value.depth as Array<any>).map(CreateVaultMarketInstantExitResponseQuoteLevelsToJSON)),
    'shareOfMarkBps': value.shareOfMarkBps,
    'dealerBid': value.dealerBid,
    'committedDealers': value.committedDealers,
    'alertCents': value.alertCents,
    'muted': value.muted,
    'instantExit': ListVaultMarketOffersItemInstantExitToJSON(value.instantExit),
  };
}

