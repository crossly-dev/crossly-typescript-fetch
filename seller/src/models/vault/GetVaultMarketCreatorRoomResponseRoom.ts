import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketCreatorRoomResponseRoom {
  id: string;
  slug: string;
  presenceSlug: string;
  title: string;
  blurb?: string | null;
  status: GetVaultMarketCreatorRoomResponseRoomStatusEnum;
  note?: string | null;
  decidedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  worldHref: string;
}

export enum GetVaultMarketCreatorRoomResponseRoomStatusEnum {
  Paused = 'paused',
  Verified = 'verified',
  Applied = 'applied',
  Rejected = 'rejected'
}

export function GetVaultMarketCreatorRoomResponseRoomFromJSON(json: any): GetVaultMarketCreatorRoomResponseRoom {
  return GetVaultMarketCreatorRoomResponseRoomFromJSONTyped(json, false);
}

export function GetVaultMarketCreatorRoomResponseRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorRoomResponseRoom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'presenceSlug': json['presenceSlug'],
    'title': json['title'],
    'blurb': !exists(json, 'blurb') ? undefined : json['blurb'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'worldHref': json['worldHref'],
  };
}

export function GetVaultMarketCreatorRoomResponseRoomToJSON(value?: GetVaultMarketCreatorRoomResponseRoom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'presenceSlug': value.presenceSlug,
    'title': value.title,
    'blurb': value.blurb,
    'status': value.status,
    'note': value.note,
    'decidedAt': value.decidedAt,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'worldHref': value.worldHref,
  };
}

