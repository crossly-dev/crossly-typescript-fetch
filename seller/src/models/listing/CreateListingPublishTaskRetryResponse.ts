import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingPublishTaskRetryResponseData,
  CreateListingPublishTaskRetryResponseDataFromJSON,
  CreateListingPublishTaskRetryResponseDataFromJSONTyped,
  CreateListingPublishTaskRetryResponseDataToJSON,
} from './CreateListingPublishTaskRetryResponseData.ts';

export interface CreateListingPublishTaskRetryResponse {
  data: CreateListingPublishTaskRetryResponseData;
}

export function CreateListingPublishTaskRetryResponseFromJSON(json: any): CreateListingPublishTaskRetryResponse {
  return CreateListingPublishTaskRetryResponseFromJSONTyped(json, false);
}

export function CreateListingPublishTaskRetryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPublishTaskRetryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingPublishTaskRetryResponseDataFromJSON(json['data']),
  };
}

export function CreateListingPublishTaskRetryResponseToJSON(value?: CreateListingPublishTaskRetryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingPublishTaskRetryResponseDataToJSON(value.data),
  };
}

