import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProfileShareCardResponseData,
  CreateProfileShareCardResponseDataFromJSON,
  CreateProfileShareCardResponseDataFromJSONTyped,
  CreateProfileShareCardResponseDataToJSON,
} from './CreateProfileShareCardResponseData.ts';

export interface CreateProfileShareCardResponse {
  data: CreateProfileShareCardResponseData;
}

export function CreateProfileShareCardResponseFromJSON(json: any): CreateProfileShareCardResponse {
  return CreateProfileShareCardResponseFromJSONTyped(json, false);
}

export function CreateProfileShareCardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileShareCardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateProfileShareCardResponseDataFromJSON(json['data']),
  };
}

export function CreateProfileShareCardResponseToJSON(value?: CreateProfileShareCardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateProfileShareCardResponseDataToJSON(value.data),
  };
}

