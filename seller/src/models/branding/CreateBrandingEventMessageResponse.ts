import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingEventMessageResponseData,
  CreateBrandingEventMessageResponseDataFromJSON,
  CreateBrandingEventMessageResponseDataFromJSONTyped,
  CreateBrandingEventMessageResponseDataToJSON,
} from './CreateBrandingEventMessageResponseData.ts';

export interface CreateBrandingEventMessageResponse {
  data: CreateBrandingEventMessageResponseData;
}

export function CreateBrandingEventMessageResponseFromJSON(json: any): CreateBrandingEventMessageResponse {
  return CreateBrandingEventMessageResponseFromJSONTyped(json, false);
}

export function CreateBrandingEventMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventMessageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBrandingEventMessageResponseDataFromJSON(json['data']),
  };
}

export function CreateBrandingEventMessageResponseToJSON(value?: CreateBrandingEventMessageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBrandingEventMessageResponseDataToJSON(value.data),
  };
}

