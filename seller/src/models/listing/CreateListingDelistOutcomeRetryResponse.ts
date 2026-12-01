import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingDelistOutcomeRetryResponseData,
  CreateListingDelistOutcomeRetryResponseDataFromJSON,
  CreateListingDelistOutcomeRetryResponseDataFromJSONTyped,
  CreateListingDelistOutcomeRetryResponseDataToJSON,
} from './CreateListingDelistOutcomeRetryResponseData.ts';

export interface CreateListingDelistOutcomeRetryResponse {
  data: CreateListingDelistOutcomeRetryResponseData;
}

export function CreateListingDelistOutcomeRetryResponseFromJSON(json: any): CreateListingDelistOutcomeRetryResponse {
  return CreateListingDelistOutcomeRetryResponseFromJSONTyped(json, false);
}

export function CreateListingDelistOutcomeRetryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDelistOutcomeRetryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingDelistOutcomeRetryResponseDataFromJSON(json['data']),
  };
}

export function CreateListingDelistOutcomeRetryResponseToJSON(value?: CreateListingDelistOutcomeRetryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingDelistOutcomeRetryResponseDataToJSON(value.data),
  };
}

