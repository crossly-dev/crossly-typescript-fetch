import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontSiteResolveResponseData,
  CreateStorefrontSiteResolveResponseDataFromJSON,
  CreateStorefrontSiteResolveResponseDataFromJSONTyped,
  CreateStorefrontSiteResolveResponseDataToJSON,
} from './CreateStorefrontSiteResolveResponseData.ts';

export interface CreateStorefrontSiteResolveResponse {
  data: CreateStorefrontSiteResolveResponseData;
}

export function CreateStorefrontSiteResolveResponseFromJSON(json: any): CreateStorefrontSiteResolveResponse {
  return CreateStorefrontSiteResolveResponseFromJSONTyped(json, false);
}

export function CreateStorefrontSiteResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSiteResolveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontSiteResolveResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontSiteResolveResponseToJSON(value?: CreateStorefrontSiteResolveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontSiteResolveResponseDataToJSON(value.data),
  };
}

