import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldMarketListingResponseData,
  CreateWorldMarketListingResponseDataFromJSON,
  CreateWorldMarketListingResponseDataFromJSONTyped,
  CreateWorldMarketListingResponseDataToJSON,
} from './CreateWorldMarketListingResponseData.ts';

export interface CreateWorldMarketListingResponse {
  data: CreateWorldMarketListingResponseData;
}

export function CreateWorldMarketListingResponseFromJSON(json: any): CreateWorldMarketListingResponse {
  return CreateWorldMarketListingResponseFromJSONTyped(json, false);
}

export function CreateWorldMarketListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldMarketListingResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldMarketListingResponseToJSON(value?: CreateWorldMarketListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldMarketListingResponseDataToJSON(value.data),
  };
}

