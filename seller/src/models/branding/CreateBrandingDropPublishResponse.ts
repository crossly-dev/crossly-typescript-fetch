import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropPublishResponseData,
  CreateBrandingDropPublishResponseDataFromJSON,
  CreateBrandingDropPublishResponseDataFromJSONTyped,
  CreateBrandingDropPublishResponseDataToJSON,
} from './CreateBrandingDropPublishResponseData.ts';

export interface CreateBrandingDropPublishResponse {
  data: CreateBrandingDropPublishResponseData;
}

export function CreateBrandingDropPublishResponseFromJSON(json: any): CreateBrandingDropPublishResponse {
  return CreateBrandingDropPublishResponseFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBrandingDropPublishResponseDataFromJSON(json['data']),
  };
}

export function CreateBrandingDropPublishResponseToJSON(value?: CreateBrandingDropPublishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBrandingDropPublishResponseDataToJSON(value.data),
  };
}

