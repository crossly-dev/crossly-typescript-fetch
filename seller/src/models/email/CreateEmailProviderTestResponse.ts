import { exists, mapValues } from '../../runtime.ts';
import {
  CreateEmailProviderTestResponseData,
  CreateEmailProviderTestResponseDataFromJSON,
  CreateEmailProviderTestResponseDataFromJSONTyped,
  CreateEmailProviderTestResponseDataToJSON,
} from './CreateEmailProviderTestResponseData.ts';

export interface CreateEmailProviderTestResponse {
  data: CreateEmailProviderTestResponseData;
}

export function CreateEmailProviderTestResponseFromJSON(json: any): CreateEmailProviderTestResponse {
  return CreateEmailProviderTestResponseFromJSONTyped(json, false);
}

export function CreateEmailProviderTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateEmailProviderTestResponseDataFromJSON(json['data']),
  };
}

export function CreateEmailProviderTestResponseToJSON(value?: CreateEmailProviderTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateEmailProviderTestResponseDataToJSON(value.data),
  };
}

