import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultMarketShareGiftsItem {
  id: string;
  seriesId: string;
  shares: number;
  status: string;
  message?: string | null;
  venue: string;
  direction?: ListBuyerVaultMarketShareGiftsItemDirectionEnum;
  costBasisCents?: number | null;
  expiresAt: string;
  acceptedAt?: string | null;
  settledAt?: string | null;
  note?: string | null;
  createdAt: string;
}

export enum ListBuyerVaultMarketShareGiftsItemDirectionEnum {
  Sent = 'sent',
  Received = 'received'
}

export function ListBuyerVaultMarketShareGiftsItemFromJSON(json: any): ListBuyerVaultMarketShareGiftsItem {
  return ListBuyerVaultMarketShareGiftsItemFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareGiftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareGiftsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'seriesId': json['seriesId'],
    'shares': json['shares'],
    'status': json['status'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'venue': json['venue'],
    'direction': !exists(json, 'direction') ? undefined : json['direction'],
    'costBasisCents': !exists(json, 'costBasisCents') ? undefined : json['costBasisCents'],
    'expiresAt': json['expiresAt'],
    'acceptedAt': !exists(json, 'acceptedAt') ? undefined : json['acceptedAt'],
    'settledAt': !exists(json, 'settledAt') ? undefined : json['settledAt'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'createdAt': json['createdAt'],
  };
}

export function ListBuyerVaultMarketShareGiftsItemToJSON(value?: ListBuyerVaultMarketShareGiftsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'seriesId': value.seriesId,
    'shares': value.shares,
    'status': value.status,
    'message': value.message,
    'venue': value.venue,
    'direction': value.direction,
    'costBasisCents': value.costBasisCents,
    'expiresAt': value.expiresAt,
    'acceptedAt': value.acceptedAt,
    'settledAt': value.settledAt,
    'note': value.note,
    'createdAt': value.createdAt,
  };
}

