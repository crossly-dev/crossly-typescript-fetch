import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldOutfitsItem,
  ListWorldOutfitsItemFromJSON,
  ListWorldOutfitsItemFromJSONTyped,
  ListWorldOutfitsItemToJSON,
} from './ListWorldOutfitsItem.ts';

export interface UpdateWorldOutfitResponse {
  data: ListWorldOutfitsItem;
}

export function UpdateWorldOutfitResponseFromJSON(json: any): UpdateWorldOutfitResponse {
  return UpdateWorldOutfitResponseFromJSONTyped(json, false);
}

export function UpdateWorldOutfitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldOutfitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldOutfitsItemFromJSON(json['data']),
  };
}

export function UpdateWorldOutfitResponseToJSON(value?: UpdateWorldOutfitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldOutfitsItemToJSON(value.data),
  };
}

