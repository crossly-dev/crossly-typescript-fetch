import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAuctionMineResponseConsigned {
  hasReserve: boolean;
  reserveCents?: number | null;
  id: string;
  status: string;
  outcome?: string | null;
  title?: string | null;
  imageUrl?: string | null;
  priceCents?: number | null;
  bidCount: number;
  endsAt: string;
}

export function GetVaultMarketAuctionMineResponseConsignedFromJSON(json: any): GetVaultMarketAuctionMineResponseConsigned {
  return GetVaultMarketAuctionMineResponseConsignedFromJSONTyped(json, false);
}

export function GetVaultMarketAuctionMineResponseConsignedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionMineResponseConsigned {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hasReserve': json['hasReserve'],
    'reserveCents': !exists(json, 'reserveCents') ? undefined : json['reserveCents'],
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

export function GetVaultMarketAuctionMineResponseConsignedToJSON(value?: GetVaultMarketAuctionMineResponseConsigned | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hasReserve': value.hasReserve,
    'reserveCents': value.reserveCents,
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

