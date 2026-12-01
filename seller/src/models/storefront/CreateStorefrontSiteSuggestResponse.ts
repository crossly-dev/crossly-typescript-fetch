import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontSiteSuggestResponseData,
  CreateStorefrontSiteSuggestResponseDataFromJSON,
  CreateStorefrontSiteSuggestResponseDataFromJSONTyped,
  CreateStorefrontSiteSuggestResponseDataToJSON,
} from './CreateStorefrontSiteSuggestResponseData.ts';

export interface CreateStorefrontSiteSuggestResponse {
  data: CreateStorefrontSiteSuggestResponseData;
}

export function CreateStorefrontSiteSuggestResponseFromJSON(json: any): CreateStorefrontSiteSuggestResponse {
  return CreateStorefrontSiteSuggestResponseFromJSONTyped(json, false);
}

export function CreateStorefrontSiteSuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSiteSuggestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontSiteSuggestResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontSiteSuggestResponseToJSON(value?: CreateStorefrontSiteSuggestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontSiteSuggestResponseDataToJSON(value.data),
  };
}

