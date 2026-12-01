import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorCardGamesItemSets {
  id: string;
  name: string;
  setCode: string;
  cards: number;
}

export function ListCreatorCardGamesItemSetsFromJSON(json: any): ListCreatorCardGamesItemSets {
  return ListCreatorCardGamesItemSetsFromJSONTyped(json, false);
}

export function ListCreatorCardGamesItemSetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesItemSets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'setCode': json['setCode'],
    'cards': json['cards'],
  };
}

export function ListCreatorCardGamesItemSetsToJSON(value?: ListCreatorCardGamesItemSets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'setCode': value.setCode,
    'cards': value.cards,
  };
}

