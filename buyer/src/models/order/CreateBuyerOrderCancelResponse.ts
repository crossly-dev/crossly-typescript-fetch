import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerOrderCancelResponseData,
  CreateBuyerOrderCancelResponseDataFromJSON,
  CreateBuyerOrderCancelResponseDataFromJSONTyped,
  CreateBuyerOrderCancelResponseDataToJSON,
} from './CreateBuyerOrderCancelResponseData.ts';

export interface CreateBuyerOrderCancelResponse {
  data: CreateBuyerOrderCancelResponseData;
}

export function CreateBuyerOrderCancelResponseFromJSON(json: any): CreateBuyerOrderCancelResponse {
  return CreateBuyerOrderCancelResponseFromJSONTyped(json, false);
}

export function CreateBuyerOrderCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerOrderCancelResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerOrderCancelResponseToJSON(value?: CreateBuyerOrderCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerOrderCancelResponseDataToJSON(value.data),
  };
}

