import { exists, mapValues } from '../../runtime.ts';
import {
  ListShowroomsItem,
  ListShowroomsItemFromJSON,
  ListShowroomsItemFromJSONTyped,
  ListShowroomsItemToJSON,
} from './ListShowroomsItem.ts';

export interface CreateShowroomResponse {
  data: ListShowroomsItem;
}

export function CreateShowroomResponseFromJSON(json: any): CreateShowroomResponse {
  return CreateShowroomResponseFromJSONTyped(json, false);
}

export function CreateShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListShowroomsItemFromJSON(json['data']),
  };
}

export function CreateShowroomResponseToJSON(value?: CreateShowroomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListShowroomsItemToJSON(value.data),
  };
}

