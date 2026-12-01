import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceOrderedItem,
  GetWorldExperienceOrderedItemFromJSON,
  GetWorldExperienceOrderedItemFromJSONTyped,
  GetWorldExperienceOrderedItemToJSON,
} from '../world/GetWorldExperienceOrderedItem.ts';

export interface WorldExperienceOrderedEntryResponse {
  data: GetWorldExperienceOrderedItem;
}

export function WorldExperienceOrderedEntryResponseFromJSON(json: any): WorldExperienceOrderedEntryResponse {
  return WorldExperienceOrderedEntryResponseFromJSONTyped(json, false);
}

export function WorldExperienceOrderedEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceOrderedEntryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceOrderedItemFromJSON(json['data']),
  };
}

export function WorldExperienceOrderedEntryResponseToJSON(value?: WorldExperienceOrderedEntryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceOrderedItemToJSON(value.data),
  };
}

