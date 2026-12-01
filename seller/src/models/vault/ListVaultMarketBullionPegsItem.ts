import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketBullionPegsItem {
  id: string;
  bookKey: string;
  side: string;
  quantity: number;
  filled: number;
  kind: string;
  premiumCents?: number | null;
  premiumBps?: number | null;
  floorCents?: number | null;
  capCents?: number | null;
  peg: string;
  funding: string;
  orderId?: string | null;
  status: string;
  pulledReason?: string | null;
  lastPriceCents?: number | null;
  lastSpotCents?: number | null;
  pricedAt?: string | null;
  familyPegId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export function ListVaultMarketBullionPegsItemFromJSON(json: any): ListVaultMarketBullionPegsItem {
  return ListVaultMarketBullionPegsItemFromJSONTyped(json, false);
}

export function ListVaultMarketBullionPegsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBullionPegsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'side': json['side'],
    'quantity': json['quantity'],
    'filled': json['filled'],
    'kind': json['kind'],
    'premiumCents': !exists(json, 'premiumCents') ? undefined : json['premiumCents'],
    'premiumBps': !exists(json, 'premiumBps') ? undefined : json['premiumBps'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'capCents': !exists(json, 'capCents') ? undefined : json['capCents'],
    'peg': json['peg'],
    'funding': json['funding'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'status': json['status'],
    'pulledReason': !exists(json, 'pulledReason') ? undefined : json['pulledReason'],
    'lastPriceCents': !exists(json, 'lastPriceCents') ? undefined : json['lastPriceCents'],
    'lastSpotCents': !exists(json, 'lastSpotCents') ? undefined : json['lastSpotCents'],
    'pricedAt': !exists(json, 'pricedAt') ? undefined : json['pricedAt'],
    'familyPegId': !exists(json, 'familyPegId') ? undefined : json['familyPegId'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListVaultMarketBullionPegsItemToJSON(value?: ListVaultMarketBullionPegsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'side': value.side,
    'quantity': value.quantity,
    'filled': value.filled,
    'kind': value.kind,
    'premiumCents': value.premiumCents,
    'premiumBps': value.premiumBps,
    'floorCents': value.floorCents,
    'capCents': value.capCents,
    'peg': value.peg,
    'funding': value.funding,
    'orderId': value.orderId,
    'status': value.status,
    'pulledReason': value.pulledReason,
    'lastPriceCents': value.lastPriceCents,
    'lastSpotCents': value.lastSpotCents,
    'pricedAt': value.pricedAt,
    'familyPegId': value.familyPegId,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

