import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldOutfitResponseData,
  CreateWorldOutfitResponseDataFromJSON,
  CreateWorldOutfitResponseDataFromJSONTyped,
  CreateWorldOutfitResponseDataToJSON,
} from './CreateWorldOutfitResponseData.ts';

export interface CreateWorldOutfitResponse {
  data: CreateWorldOutfitResponseData;
}

export function CreateWorldOutfitResponseFromJSON(json: any): CreateWorldOutfitResponse {
  return CreateWorldOutfitResponseFromJSONTyped(json, false);
}

export function CreateWorldOutfitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldOutfitResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldOutfitResponseToJSON(value?: CreateWorldOutfitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldOutfitResponseDataToJSON(value.data),
  };
}

