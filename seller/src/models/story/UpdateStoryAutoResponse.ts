import { exists, mapValues } from '../../runtime.ts';
import {
  ListStoryAutoItem,
  ListStoryAutoItemFromJSON,
  ListStoryAutoItemFromJSONTyped,
  ListStoryAutoItemToJSON,
} from './ListStoryAutoItem.ts';

export interface UpdateStoryAutoResponse {
  data: ListStoryAutoItem;
}

export function UpdateStoryAutoResponseFromJSON(json: any): UpdateStoryAutoResponse {
  return UpdateStoryAutoResponseFromJSONTyped(json, false);
}

export function UpdateStoryAutoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStoryAutoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListStoryAutoItemFromJSON(json['data']),
  };
}

export function UpdateStoryAutoResponseToJSON(value?: UpdateStoryAutoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListStoryAutoItemToJSON(value.data),
  };
}

