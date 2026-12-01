import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemModelsItem,
  ListCreatorItemModelsItemFromJSON,
  ListCreatorItemModelsItemFromJSONTyped,
  ListCreatorItemModelsItemToJSON,
} from '../creator/ListCreatorItemModelsItem.ts';

export interface CreatorItemModelResponse {
  data: ListCreatorItemModelsItem;
}

export function CreatorItemModelResponseFromJSON(json: any): CreatorItemModelResponse {
  return CreatorItemModelResponseFromJSONTyped(json, false);
}

export function CreatorItemModelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorItemModelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListCreatorItemModelsItemFromJSON(json['data']),
  };
}

export function CreatorItemModelResponseToJSON(value?: CreatorItemModelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListCreatorItemModelsItemToJSON(value.data),
  };
}

