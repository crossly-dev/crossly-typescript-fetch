import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropReleaseRetryResponseData,
  CreateBrandingDropReleaseRetryResponseDataFromJSON,
  CreateBrandingDropReleaseRetryResponseDataFromJSONTyped,
  CreateBrandingDropReleaseRetryResponseDataToJSON,
} from './CreateBrandingDropReleaseRetryResponseData.ts';

export interface CreateBrandingDropReleaseRetryResponse {
  data: CreateBrandingDropReleaseRetryResponseData;
}

export function CreateBrandingDropReleaseRetryResponseFromJSON(json: any): CreateBrandingDropReleaseRetryResponse {
  return CreateBrandingDropReleaseRetryResponseFromJSONTyped(json, false);
}

export function CreateBrandingDropReleaseRetryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropReleaseRetryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBrandingDropReleaseRetryResponseDataFromJSON(json['data']),
  };
}

export function CreateBrandingDropReleaseRetryResponseToJSON(value?: CreateBrandingDropReleaseRetryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBrandingDropReleaseRetryResponseDataToJSON(value.data),
  };
}

