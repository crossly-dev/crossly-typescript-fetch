import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingUnscheduleResponseData,
  CreateListingUnscheduleResponseDataFromJSON,
  CreateListingUnscheduleResponseDataFromJSONTyped,
  CreateListingUnscheduleResponseDataToJSON,
} from './CreateListingUnscheduleResponseData.ts';

export interface CreateListingUnscheduleResponse {
  data: CreateListingUnscheduleResponseData;
}

export function CreateListingUnscheduleResponseFromJSON(json: any): CreateListingUnscheduleResponse {
  return CreateListingUnscheduleResponseFromJSONTyped(json, false);
}

export function CreateListingUnscheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingUnscheduleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingUnscheduleResponseDataFromJSON(json['data']),
  };
}

export function CreateListingUnscheduleResponseToJSON(value?: CreateListingUnscheduleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingUnscheduleResponseDataToJSON(value.data),
  };
}

