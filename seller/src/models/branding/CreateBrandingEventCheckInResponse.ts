import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingEventCheckInResponseData,
  CreateBrandingEventCheckInResponseDataFromJSON,
  CreateBrandingEventCheckInResponseDataFromJSONTyped,
  CreateBrandingEventCheckInResponseDataToJSON,
} from './CreateBrandingEventCheckInResponseData.ts';

export interface CreateBrandingEventCheckInResponse {
  data: CreateBrandingEventCheckInResponseData;
}

export function CreateBrandingEventCheckInResponseFromJSON(json: any): CreateBrandingEventCheckInResponse {
  return CreateBrandingEventCheckInResponseFromJSONTyped(json, false);
}

export function CreateBrandingEventCheckInResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCheckInResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBrandingEventCheckInResponseDataFromJSON(json['data']),
  };
}

export function CreateBrandingEventCheckInResponseToJSON(value?: CreateBrandingEventCheckInResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBrandingEventCheckInResponseDataToJSON(value.data),
  };
}

