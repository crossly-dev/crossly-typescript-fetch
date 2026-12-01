import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPlaceBansItem {
  userId: string;
  /**
   * Their room name, or the pseudonym they had in the room when banned.
   */
  name: string;
  bannedAt: string;
}

export function ListWorldPlaceBansItemFromJSON(json: any): ListWorldPlaceBansItem {
  return ListWorldPlaceBansItemFromJSONTyped(json, false);
}

export function ListWorldPlaceBansItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceBansItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'bannedAt': json['bannedAt'],
  };
}

export function ListWorldPlaceBansItemToJSON(value?: ListWorldPlaceBansItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'bannedAt': value.bannedAt,
  };
}

