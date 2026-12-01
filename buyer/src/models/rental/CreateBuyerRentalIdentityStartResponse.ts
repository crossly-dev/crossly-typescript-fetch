import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerRentalIdentityStartResponseData,
  CreateBuyerRentalIdentityStartResponseDataFromJSON,
  CreateBuyerRentalIdentityStartResponseDataFromJSONTyped,
  CreateBuyerRentalIdentityStartResponseDataToJSON,
} from './CreateBuyerRentalIdentityStartResponseData.ts';

export interface CreateBuyerRentalIdentityStartResponse {
  data: CreateBuyerRentalIdentityStartResponseData;
}

export function CreateBuyerRentalIdentityStartResponseFromJSON(json: any): CreateBuyerRentalIdentityStartResponse {
  return CreateBuyerRentalIdentityStartResponseFromJSONTyped(json, false);
}

export function CreateBuyerRentalIdentityStartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalIdentityStartResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerRentalIdentityStartResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerRentalIdentityStartResponseToJSON(value?: CreateBuyerRentalIdentityStartResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerRentalIdentityStartResponseDataToJSON(value.data),
  };
}

