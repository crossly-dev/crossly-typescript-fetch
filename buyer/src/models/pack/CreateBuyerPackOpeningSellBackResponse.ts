import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerPackOpeningSellBackResponseData,
  CreateBuyerPackOpeningSellBackResponseDataFromJSON,
  CreateBuyerPackOpeningSellBackResponseDataFromJSONTyped,
  CreateBuyerPackOpeningSellBackResponseDataToJSON,
} from './CreateBuyerPackOpeningSellBackResponseData.ts';

export interface CreateBuyerPackOpeningSellBackResponse {
  data: CreateBuyerPackOpeningSellBackResponseData;
}

export function CreateBuyerPackOpeningSellBackResponseFromJSON(json: any): CreateBuyerPackOpeningSellBackResponse {
  return CreateBuyerPackOpeningSellBackResponseFromJSONTyped(json, false);
}

export function CreateBuyerPackOpeningSellBackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackOpeningSellBackResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerPackOpeningSellBackResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerPackOpeningSellBackResponseToJSON(value?: CreateBuyerPackOpeningSellBackResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerPackOpeningSellBackResponseDataToJSON(value.data),
  };
}

