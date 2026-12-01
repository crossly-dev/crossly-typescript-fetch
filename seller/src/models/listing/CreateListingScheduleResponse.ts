import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingScheduleResponseData,
  CreateListingScheduleResponseDataFromJSON,
  CreateListingScheduleResponseDataFromJSONTyped,
  CreateListingScheduleResponseDataToJSON,
} from './CreateListingScheduleResponseData.ts';

export interface CreateListingScheduleResponse {
  data: CreateListingScheduleResponseData;
}

export function CreateListingScheduleResponseFromJSON(json: any): CreateListingScheduleResponse {
  return CreateListingScheduleResponseFromJSONTyped(json, false);
}

export function CreateListingScheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingScheduleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingScheduleResponseDataFromJSON(json['data']),
  };
}

export function CreateListingScheduleResponseToJSON(value?: CreateListingScheduleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingScheduleResponseDataToJSON(value.data),
  };
}

