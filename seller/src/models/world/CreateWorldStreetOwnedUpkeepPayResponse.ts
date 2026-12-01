import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldStreetOwnedUpkeepPayResponseData,
  CreateWorldStreetOwnedUpkeepPayResponseDataFromJSON,
  CreateWorldStreetOwnedUpkeepPayResponseDataFromJSONTyped,
  CreateWorldStreetOwnedUpkeepPayResponseDataToJSON,
} from './CreateWorldStreetOwnedUpkeepPayResponseData.ts';

export interface CreateWorldStreetOwnedUpkeepPayResponse {
  data: CreateWorldStreetOwnedUpkeepPayResponseData;
}

export function CreateWorldStreetOwnedUpkeepPayResponseFromJSON(json: any): CreateWorldStreetOwnedUpkeepPayResponse {
  return CreateWorldStreetOwnedUpkeepPayResponseFromJSONTyped(json, false);
}

export function CreateWorldStreetOwnedUpkeepPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStreetOwnedUpkeepPayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldStreetOwnedUpkeepPayResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldStreetOwnedUpkeepPayResponseToJSON(value?: CreateWorldStreetOwnedUpkeepPayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldStreetOwnedUpkeepPayResponseDataToJSON(value.data),
  };
}

