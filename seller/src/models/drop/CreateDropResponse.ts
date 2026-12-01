import { exists, mapValues } from '../../runtime.ts';
import {
  ListDropMineItem,
  ListDropMineItemFromJSON,
  ListDropMineItemFromJSONTyped,
  ListDropMineItemToJSON,
} from './ListDropMineItem.ts';

export interface CreateDropResponse {
  drop: ListDropMineItem;
}

export function CreateDropResponseFromJSON(json: any): CreateDropResponse {
  return CreateDropResponseFromJSONTyped(json, false);
}

export function CreateDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'drop': ListDropMineItemFromJSON(json['drop']),
  };
}

export function CreateDropResponseToJSON(value?: CreateDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'drop': ListDropMineItemToJSON(value.drop),
  };
}

