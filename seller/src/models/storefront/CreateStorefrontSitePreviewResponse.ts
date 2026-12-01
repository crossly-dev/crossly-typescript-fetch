import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontSitePreviewResponseData,
  CreateStorefrontSitePreviewResponseDataFromJSON,
  CreateStorefrontSitePreviewResponseDataFromJSONTyped,
  CreateStorefrontSitePreviewResponseDataToJSON,
} from './CreateStorefrontSitePreviewResponseData.ts';

export interface CreateStorefrontSitePreviewResponse {
  data: CreateStorefrontSitePreviewResponseData;
}

export function CreateStorefrontSitePreviewResponseFromJSON(json: any): CreateStorefrontSitePreviewResponse {
  return CreateStorefrontSitePreviewResponseFromJSONTyped(json, false);
}

export function CreateStorefrontSitePreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontSitePreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontSitePreviewResponseToJSON(value?: CreateStorefrontSitePreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontSitePreviewResponseDataToJSON(value.data),
  };
}

