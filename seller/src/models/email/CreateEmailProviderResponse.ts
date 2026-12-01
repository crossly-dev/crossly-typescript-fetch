import { exists, mapValues } from '../../runtime.ts';
import {
  CreateEmailProviderResponseData,
  CreateEmailProviderResponseDataFromJSON,
  CreateEmailProviderResponseDataFromJSONTyped,
  CreateEmailProviderResponseDataToJSON,
} from './CreateEmailProviderResponseData.ts';

export interface CreateEmailProviderResponse {
  data: CreateEmailProviderResponseData;
}

export function CreateEmailProviderResponseFromJSON(json: any): CreateEmailProviderResponse {
  return CreateEmailProviderResponseFromJSONTyped(json, false);
}

export function CreateEmailProviderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateEmailProviderResponseDataFromJSON(json['data']),
  };
}

export function CreateEmailProviderResponseToJSON(value?: CreateEmailProviderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateEmailProviderResponseDataToJSON(value.data),
  };
}

