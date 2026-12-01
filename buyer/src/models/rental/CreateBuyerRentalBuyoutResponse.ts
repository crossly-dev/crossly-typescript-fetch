import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerRentalBuyoutResponseData,
  CreateBuyerRentalBuyoutResponseDataFromJSON,
  CreateBuyerRentalBuyoutResponseDataFromJSONTyped,
  CreateBuyerRentalBuyoutResponseDataToJSON,
} from './CreateBuyerRentalBuyoutResponseData.ts';

export interface CreateBuyerRentalBuyoutResponse {
  data: CreateBuyerRentalBuyoutResponseData;
}

export function CreateBuyerRentalBuyoutResponseFromJSON(json: any): CreateBuyerRentalBuyoutResponse {
  return CreateBuyerRentalBuyoutResponseFromJSONTyped(json, false);
}

export function CreateBuyerRentalBuyoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalBuyoutResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerRentalBuyoutResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerRentalBuyoutResponseToJSON(value?: CreateBuyerRentalBuyoutResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerRentalBuyoutResponseDataToJSON(value.data),
  };
}

