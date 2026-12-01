import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgMeResponseDataPacks {
  id: string;
  reason: string;
  cards?: Array<string> | null;
  openedAt?: Date | null;
  createdAt: Date;
}

export function GetTcgMeResponseDataPacksFromJSON(json: any): GetTcgMeResponseDataPacks {
  return GetTcgMeResponseDataPacksFromJSONTyped(json, false);
}

export function GetTcgMeResponseDataPacksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMeResponseDataPacks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'reason': json['reason'],
    'cards': !exists(json, 'cards') ? undefined : json['cards'],
    'openedAt': !exists(json, 'openedAt') ? undefined : (json['openedAt'] === null ? null : new Date(json['openedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetTcgMeResponseDataPacksToJSON(value?: GetTcgMeResponseDataPacks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'reason': value.reason,
    'cards': value.cards,
    'openedAt': value.openedAt === undefined ? undefined : (value.openedAt === null ? null : value.openedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

