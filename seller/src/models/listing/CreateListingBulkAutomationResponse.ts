import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkAutomationResponseData,
  CreateListingBulkAutomationResponseDataFromJSON,
  CreateListingBulkAutomationResponseDataFromJSONTyped,
  CreateListingBulkAutomationResponseDataToJSON,
} from './CreateListingBulkAutomationResponseData.ts';

export interface CreateListingBulkAutomationResponse {
  data: CreateListingBulkAutomationResponseData;
}

export function CreateListingBulkAutomationResponseFromJSON(json: any): CreateListingBulkAutomationResponse {
  return CreateListingBulkAutomationResponseFromJSONTyped(json, false);
}

export function CreateListingBulkAutomationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAutomationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingBulkAutomationResponseDataFromJSON(json['data']),
  };
}

export function CreateListingBulkAutomationResponseToJSON(value?: CreateListingBulkAutomationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingBulkAutomationResponseDataToJSON(value.data),
  };
}

