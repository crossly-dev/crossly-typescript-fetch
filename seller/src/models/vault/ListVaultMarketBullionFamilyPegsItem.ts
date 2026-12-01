import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketBullionPegsItem,
  ListVaultMarketBullionPegsItemFromJSON,
  ListVaultMarketBullionPegsItemFromJSONTyped,
  ListVaultMarketBullionPegsItemToJSON,
} from './ListVaultMarketBullionPegsItem.ts';

export interface ListVaultMarketBullionFamilyPegsItem {
  id: string;
  slug: string;
  condition: string;
  side: string;
  quantity: number;
  filled: number;
  remaining: number;
  kind: string;
  premiumCents?: number | null;
  premiumBps?: number | null;
  floorCents?: number | null;
  capCents?: number | null;
  peg: string;
  funding: string;
  status: string;
  stoppedReason?: string | null;
  note: string;
  legs: Array<ListVaultMarketBullionPegsItem>;
  resting: number;
  createdAt: string;
  updatedAt: string;
}

export function ListVaultMarketBullionFamilyPegsItemFromJSON(json: any): ListVaultMarketBullionFamilyPegsItem {
  return ListVaultMarketBullionFamilyPegsItemFromJSONTyped(json, false);
}

export function ListVaultMarketBullionFamilyPegsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBullionFamilyPegsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'condition': json['condition'],
    'side': json['side'],
    'quantity': json['quantity'],
    'filled': json['filled'],
    'remaining': json['remaining'],
    'kind': json['kind'],
    'premiumCents': !exists(json, 'premiumCents') ? undefined : json['premiumCents'],
    'premiumBps': !exists(json, 'premiumBps') ? undefined : json['premiumBps'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'capCents': !exists(json, 'capCents') ? undefined : json['capCents'],
    'peg': json['peg'],
    'funding': json['funding'],
    'status': json['status'],
    'stoppedReason': !exists(json, 'stoppedReason') ? undefined : json['stoppedReason'],
    'note': json['note'],
    'legs': ((json['legs'] as Array<any>).map(ListVaultMarketBullionPegsItemFromJSON)),
    'resting': json['resting'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListVaultMarketBullionFamilyPegsItemToJSON(value?: ListVaultMarketBullionFamilyPegsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'condition': value.condition,
    'side': value.side,
    'quantity': value.quantity,
    'filled': value.filled,
    'remaining': value.remaining,
    'kind': value.kind,
    'premiumCents': value.premiumCents,
    'premiumBps': value.premiumBps,
    'floorCents': value.floorCents,
    'capCents': value.capCents,
    'peg': value.peg,
    'funding': value.funding,
    'status': value.status,
    'stoppedReason': value.stoppedReason,
    'note': value.note,
    'legs': ((value.legs as Array<any>).map(ListVaultMarketBullionPegsItemToJSON)),
    'resting': value.resting,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

