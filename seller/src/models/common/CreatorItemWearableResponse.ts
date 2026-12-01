import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemWearablesItem,
  ListCreatorItemWearablesItemFromJSON,
  ListCreatorItemWearablesItemFromJSONTyped,
  ListCreatorItemWearablesItemToJSON,
} from '../creator/ListCreatorItemWearablesItem.ts';

export interface CreatorItemWearableResponse {
  data: ListCreatorItemWearablesItem;
}

export function CreatorItemWearableResponseFromJSON(json: any): CreatorItemWearableResponse {
  return CreatorItemWearableResponseFromJSONTyped(json, false);
}

export function CreatorItemWearableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorItemWearableResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListCreatorItemWearablesItemFromJSON(json['data']),
  };
}

export function CreatorItemWearableResponseToJSON(value?: CreatorItemWearableResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListCreatorItemWearablesItemToJSON(value.data),
  };
}

