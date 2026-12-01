import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontSitePostResponseData,
  StorefrontSitePostResponseDataFromJSON,
  StorefrontSitePostResponseDataFromJSONTyped,
  StorefrontSitePostResponseDataToJSON,
} from './StorefrontSitePostResponseData.ts';

export interface StorefrontSitePostResponse {
  data: StorefrontSitePostResponseData;
}

export function StorefrontSitePostResponseFromJSON(json: any): StorefrontSitePostResponse {
  return StorefrontSitePostResponseFromJSONTyped(json, false);
}

export function StorefrontSitePostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontSitePostResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': StorefrontSitePostResponseDataFromJSON(json['data']),
  };
}

export function StorefrontSitePostResponseToJSON(value?: StorefrontSitePostResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': StorefrontSitePostResponseDataToJSON(value.data),
  };
}

