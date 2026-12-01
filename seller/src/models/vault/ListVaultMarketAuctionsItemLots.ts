import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketAuctionsItemLots {
  id: string;
  lotNumber: number;
  status: string;
  title?: string | null;
  imageUrl?: string | null;
  bookKey: string;
  markCents?: number | null;
  priceCents?: number | null;
  bidCount: number;
  endsAt: string;
  hasReserve: boolean;
  featuredStreamId?: string | null;
}

export function ListVaultMarketAuctionsItemLotsFromJSON(json: any): ListVaultMarketAuctionsItemLots {
  return ListVaultMarketAuctionsItemLotsFromJSONTyped(json, false);
}

export function ListVaultMarketAuctionsItemLotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAuctionsItemLots {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'lotNumber': json['lotNumber'],
    'status': json['status'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'bookKey': json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'bidCount': json['bidCount'],
    'endsAt': json['endsAt'],
    'hasReserve': json['hasReserve'],
    'featuredStreamId': !exists(json, 'featuredStreamId') ? undefined : json['featuredStreamId'],
  };
}

export function ListVaultMarketAuctionsItemLotsToJSON(value?: ListVaultMarketAuctionsItemLots | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'lotNumber': value.lotNumber,
    'status': value.status,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'priceCents': value.priceCents,
    'bidCount': value.bidCount,
    'endsAt': value.endsAt,
    'hasReserve': value.hasReserve,
    'featuredStreamId': value.featuredStreamId,
  };
}

