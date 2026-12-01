import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerTotalRequestResponseData,
  CreateBuyerTotalRequestResponseDataFromJSON,
  CreateBuyerTotalRequestResponseDataFromJSONTyped,
  CreateBuyerTotalRequestResponseDataToJSON,
} from './CreateBuyerTotalRequestResponseData.ts';

export interface CreateBuyerTotalRequestResponse {
  data: CreateBuyerTotalRequestResponseData;
}

export function CreateBuyerTotalRequestResponseFromJSON(json: any): CreateBuyerTotalRequestResponse {
  return CreateBuyerTotalRequestResponseFromJSONTyped(json, false);
}

export function CreateBuyerTotalRequestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerTotalRequestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerTotalRequestResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerTotalRequestResponseToJSON(value?: CreateBuyerTotalRequestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerTotalRequestResponseDataToJSON(value.data),
  };
}

