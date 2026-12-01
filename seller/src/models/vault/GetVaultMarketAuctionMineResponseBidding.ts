import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAuctionMineResponseBidding {
  maxCents?: number | null;
  leading: boolean;
  won: boolean;
  id: string;
  status: string;
  outcome?: string | null;
  title?: string | null;
  imageUrl?: string | null;
  priceCents?: number | null;
  bidCount: number;
  endsAt: string;
}

export function GetVaultMarketAuctionMineResponseBiddingFromJSON(json: any): GetVaultMarketAuctionMineResponseBidding {
  return GetVaultMarketAuctionMineResponseBiddingFromJSONTyped(json, false);
}

export function GetVaultMarketAuctionMineResponseBiddingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionMineResponseBidding {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxCents': !exists(json, 'maxCents') ? undefined : json['maxCents'],
    'leading': json['leading'],
    'won': json['won'],
    'id': json['id'],
    'status': json['status'],
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'bidCount': json['bidCount'],
    'endsAt': json['endsAt'],
  };
}

export function GetVaultMarketAuctionMineResponseBiddingToJSON(value?: GetVaultMarketAuctionMineResponseBidding | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxCents': value.maxCents,
    'leading': value.leading,
    'won': value.won,
    'id': value.id,
    'status': value.status,
    'outcome': value.outcome,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
    'bidCount': value.bidCount,
    'endsAt': value.endsAt,
  };
}

