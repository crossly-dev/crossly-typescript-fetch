import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgDeckResponseData {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  game: string;
  cards: Array<string>;
  boss: string;
}

export function CreateTcgDeckResponseDataFromJSON(json: any): CreateTcgDeckResponseData {
  return CreateTcgDeckResponseDataFromJSONTyped(json, false);
}

export function CreateTcgDeckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgDeckResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'game': json['game'],
    'cards': json['cards'],
    'boss': json['boss'],
  };
}

export function CreateTcgDeckResponseDataToJSON(value?: CreateTcgDeckResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'game': value.game,
    'cards': value.cards,
    'boss': value.boss,
  };
}

