import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPlaceItemWantResponseData,
  CreateWorldPlaceItemWantResponseDataFromJSON,
  CreateWorldPlaceItemWantResponseDataFromJSONTyped,
  CreateWorldPlaceItemWantResponseDataToJSON,
} from './CreateWorldPlaceItemWantResponseData.ts';

export interface CreateWorldPlaceItemWantResponse {
  data: CreateWorldPlaceItemWantResponseData;
}

export function CreateWorldPlaceItemWantResponseFromJSON(json: any): CreateWorldPlaceItemWantResponse {
  return CreateWorldPlaceItemWantResponseFromJSONTyped(json, false);
}

export function CreateWorldPlaceItemWantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPlaceItemWantResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldPlaceItemWantResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldPlaceItemWantResponseToJSON(value?: CreateWorldPlaceItemWantResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldPlaceItemWantResponseDataToJSON(value.data),
  };
}

