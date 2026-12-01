import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorCardGamesItem,
  ListCreatorCardGamesItemFromJSON,
  ListCreatorCardGamesItemFromJSONTyped,
  ListCreatorCardGamesItemToJSON,
} from '../creator/ListCreatorCardGamesItem.ts';

export interface CreatorCardGameResponse {
  data: ListCreatorCardGamesItem;
}

export function CreatorCardGameResponseFromJSON(json: any): CreatorCardGameResponse {
  return CreatorCardGameResponseFromJSONTyped(json, false);
}

export function CreatorCardGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardGameResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListCreatorCardGamesItemFromJSON(json['data']),
  };
}

export function CreatorCardGameResponseToJSON(value?: CreatorCardGameResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListCreatorCardGamesItemToJSON(value.data),
  };
}

