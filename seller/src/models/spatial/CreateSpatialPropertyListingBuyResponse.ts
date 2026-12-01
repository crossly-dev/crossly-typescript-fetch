import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialPropertyListingBuyResponseData,
  CreateSpatialPropertyListingBuyResponseDataFromJSON,
  CreateSpatialPropertyListingBuyResponseDataFromJSONTyped,
  CreateSpatialPropertyListingBuyResponseDataToJSON,
} from './CreateSpatialPropertyListingBuyResponseData.ts';

export interface CreateSpatialPropertyListingBuyResponse {
  data: CreateSpatialPropertyListingBuyResponseData;
}

export function CreateSpatialPropertyListingBuyResponseFromJSON(json: any): CreateSpatialPropertyListingBuyResponse {
  return CreateSpatialPropertyListingBuyResponseFromJSONTyped(json, false);
}

export function CreateSpatialPropertyListingBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyListingBuyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialPropertyListingBuyResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialPropertyListingBuyResponseToJSON(value?: CreateSpatialPropertyListingBuyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialPropertyListingBuyResponseDataToJSON(value.data),
  };
}

