import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerOrderInrResponseData,
  CreateBuyerOrderInrResponseDataFromJSON,
  CreateBuyerOrderInrResponseDataFromJSONTyped,
  CreateBuyerOrderInrResponseDataToJSON,
} from './CreateBuyerOrderInrResponseData.ts';

export interface CreateBuyerOrderInrResponse {
  data: CreateBuyerOrderInrResponseData;
}

export function CreateBuyerOrderInrResponseFromJSON(json: any): CreateBuyerOrderInrResponse {
  return CreateBuyerOrderInrResponseFromJSONTyped(json, false);
}

export function CreateBuyerOrderInrResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderInrResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerOrderInrResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerOrderInrResponseToJSON(value?: CreateBuyerOrderInrResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerOrderInrResponseDataToJSON(value.data),
  };
}

