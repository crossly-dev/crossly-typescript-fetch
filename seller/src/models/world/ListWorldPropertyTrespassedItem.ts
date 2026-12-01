import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPropertyTrespassedItem {
  userId: string;
  name: string;
  scope: ListWorldPropertyTrespassedItemScopeEnum;
  /**
   * The room's name when scope is 'place', else null.
   */
  placeLabel?: string | null;
  placeSlug: string;
  reason?: string | null;
  bannedAt: string;
}

export enum ListWorldPropertyTrespassedItemScopeEnum {
  Owner = 'owner',
  Place = 'place'
}

export function ListWorldPropertyTrespassedItemFromJSON(json: any): ListWorldPropertyTrespassedItem {
  return ListWorldPropertyTrespassedItemFromJSONTyped(json, false);
}

export function ListWorldPropertyTrespassedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPropertyTrespassedItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'scope': json['scope'],
    'placeLabel': !exists(json, 'placeLabel') ? undefined : json['placeLabel'],
    'placeSlug': json['placeSlug'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'bannedAt': json['bannedAt'],
  };
}

export function ListWorldPropertyTrespassedItemToJSON(value?: ListWorldPropertyTrespassedItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'scope': value.scope,
    'placeLabel': value.placeLabel,
    'placeSlug': value.placeSlug,
    'reason': value.reason,
    'bannedAt': value.bannedAt,
  };
}

