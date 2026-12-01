import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketGiftsItem {
  id: string;
  direction: ListVaultMarketGiftsItemDirectionEnum;
  status: string;
  vaultItemId: string;
  title?: string | null;
  imageUrl?: string | null;
  markCents?: number | null;
  note?: string | null;
  expiresAt?: string | null;
  decidedAt?: string | null;
  createdAt: string;
}

export enum ListVaultMarketGiftsItemDirectionEnum {
  Sent = 'sent',
  Received = 'received'
}

export function ListVaultMarketGiftsItemFromJSON(json: any): ListVaultMarketGiftsItem {
  return ListVaultMarketGiftsItemFromJSONTyped(json, false);
}

export function ListVaultMarketGiftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGiftsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'direction': json['direction'],
    'status': json['status'],
    'vaultItemId': json['vaultItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketGiftsItemToJSON(value?: ListVaultMarketGiftsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'direction': value.direction,
    'status': value.status,
    'vaultItemId': value.vaultItemId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'markCents': value.markCents,
    'note': value.note,
    'expiresAt': value.expiresAt,
    'decidedAt': value.decidedAt,
    'createdAt': value.createdAt,
  };
}

