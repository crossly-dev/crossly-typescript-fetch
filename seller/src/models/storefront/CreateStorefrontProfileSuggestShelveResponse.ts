import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontProfileSuggestShelveResponseData,
  CreateStorefrontProfileSuggestShelveResponseDataFromJSON,
  CreateStorefrontProfileSuggestShelveResponseDataFromJSONTyped,
  CreateStorefrontProfileSuggestShelveResponseDataToJSON,
} from './CreateStorefrontProfileSuggestShelveResponseData.ts';

export interface CreateStorefrontProfileSuggestShelveResponse {
  data: CreateStorefrontProfileSuggestShelveResponseData;
}

export function CreateStorefrontProfileSuggestShelveResponseFromJSON(json: any): CreateStorefrontProfileSuggestShelveResponse {
  return CreateStorefrontProfileSuggestShelveResponseFromJSONTyped(json, false);
}

export function CreateStorefrontProfileSuggestShelveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontProfileSuggestShelveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontProfileSuggestShelveResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontProfileSuggestShelveResponseToJSON(value?: CreateStorefrontProfileSuggestShelveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontProfileSuggestShelveResponseDataToJSON(value.data),
  };
}

