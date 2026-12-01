import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerRentalExtensionPayResponseData,
  CreateBuyerRentalExtensionPayResponseDataFromJSON,
  CreateBuyerRentalExtensionPayResponseDataFromJSONTyped,
  CreateBuyerRentalExtensionPayResponseDataToJSON,
} from './CreateBuyerRentalExtensionPayResponseData.ts';

export interface CreateBuyerRentalExtensionPayResponse {
  data: CreateBuyerRentalExtensionPayResponseData;
}

export function CreateBuyerRentalExtensionPayResponseFromJSON(json: any): CreateBuyerRentalExtensionPayResponse {
  return CreateBuyerRentalExtensionPayResponseFromJSONTyped(json, false);
}

export function CreateBuyerRentalExtensionPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionPayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerRentalExtensionPayResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerRentalExtensionPayResponseToJSON(value?: CreateBuyerRentalExtensionPayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerRentalExtensionPayResponseDataToJSON(value.data),
  };
}

