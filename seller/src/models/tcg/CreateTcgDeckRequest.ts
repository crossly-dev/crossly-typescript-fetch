import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgDeckRequest {
  name: string;
  boss: string;
  cards: Array<string>;
  id?: string;
}

export function CreateTcgDeckRequestFromJSON(json: any): CreateTcgDeckRequest {
  return CreateTcgDeckRequestFromJSONTyped(json, false);
}

export function CreateTcgDeckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgDeckRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'boss': json['boss'],
    'cards': json['cards'],
    'id': !exists(json, 'id') ? undefined : json['id'],
  };
}

export function CreateTcgDeckRequestToJSON(value?: CreateTcgDeckRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'boss': value.boss,
    'cards': value.cards,
    'id': value.id,
  };
}

