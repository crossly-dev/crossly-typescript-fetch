import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerRentalExtensionResponseData,
  CreateBuyerRentalExtensionResponseDataFromJSON,
  CreateBuyerRentalExtensionResponseDataFromJSONTyped,
  CreateBuyerRentalExtensionResponseDataToJSON,
} from './CreateBuyerRentalExtensionResponseData.ts';

export interface CreateBuyerRentalExtensionResponse {
  data: CreateBuyerRentalExtensionResponseData;
}

export function CreateBuyerRentalExtensionResponseFromJSON(json: any): CreateBuyerRentalExtensionResponse {
  return CreateBuyerRentalExtensionResponseFromJSONTyped(json, false);
}

export function CreateBuyerRentalExtensionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerRentalExtensionResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerRentalExtensionResponseToJSON(value?: CreateBuyerRentalExtensionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerRentalExtensionResponseDataToJSON(value.data),
  };
}

