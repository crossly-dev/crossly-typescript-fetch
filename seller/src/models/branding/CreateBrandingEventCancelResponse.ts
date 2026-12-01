import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingEventCancelResponseData,
  CreateBrandingEventCancelResponseDataFromJSON,
  CreateBrandingEventCancelResponseDataFromJSONTyped,
  CreateBrandingEventCancelResponseDataToJSON,
} from './CreateBrandingEventCancelResponseData.ts';

export interface CreateBrandingEventCancelResponse {
  data: CreateBrandingEventCancelResponseData;
}

export function CreateBrandingEventCancelResponseFromJSON(json: any): CreateBrandingEventCancelResponse {
  return CreateBrandingEventCancelResponseFromJSONTyped(json, false);
}

export function CreateBrandingEventCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBrandingEventCancelResponseDataFromJSON(json['data']),
  };
}

export function CreateBrandingEventCancelResponseToJSON(value?: CreateBrandingEventCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBrandingEventCancelResponseDataToJSON(value.data),
  };
}

