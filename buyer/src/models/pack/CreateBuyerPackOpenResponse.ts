import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerPackOpenResponseData,
  CreateBuyerPackOpenResponseDataFromJSON,
  CreateBuyerPackOpenResponseDataFromJSONTyped,
  CreateBuyerPackOpenResponseDataToJSON,
} from './CreateBuyerPackOpenResponseData.ts';

export interface CreateBuyerPackOpenResponse {
  data: CreateBuyerPackOpenResponseData;
}

export function CreateBuyerPackOpenResponseFromJSON(json: any): CreateBuyerPackOpenResponse {
  return CreateBuyerPackOpenResponseFromJSONTyped(json, false);
}

export function CreateBuyerPackOpenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackOpenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerPackOpenResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerPackOpenResponseToJSON(value?: CreateBuyerPackOpenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerPackOpenResponseDataToJSON(value.data),
  };
}

