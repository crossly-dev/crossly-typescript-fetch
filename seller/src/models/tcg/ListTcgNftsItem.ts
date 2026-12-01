import { exists, mapValues } from '../../runtime.ts';
export interface ListTcgNftsItem {
  id: string;
  game: string;
  cardId: string;
  soulbound: boolean;
  status: string;
  assetId?: string | null;
  owner?: string | null;
  mintedAt?: Date | null;
}

export function ListTcgNftsItemFromJSON(json: any): ListTcgNftsItem {
  return ListTcgNftsItemFromJSONTyped(json, false);
}

export function ListTcgNftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgNftsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'game': json['game'],
    'cardId': json['cardId'],
    'soulbound': json['soulbound'],
    'status': json['status'],
    'assetId': !exists(json, 'assetId') ? undefined : json['assetId'],
    'owner': !exists(json, 'owner') ? undefined : json['owner'],
    'mintedAt': !exists(json, 'mintedAt') ? undefined : (json['mintedAt'] === null ? null : new Date(json['mintedAt'])),
  };
}

export function ListTcgNftsItemToJSON(value?: ListTcgNftsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'game': value.game,
    'cardId': value.cardId,
    'soulbound': value.soulbound,
    'status': value.status,
    'assetId': value.assetId,
    'owner': value.owner,
    'mintedAt': value.mintedAt === undefined ? undefined : (value.mintedAt === null ? null : value.mintedAt.toISOString()),
  };
}

