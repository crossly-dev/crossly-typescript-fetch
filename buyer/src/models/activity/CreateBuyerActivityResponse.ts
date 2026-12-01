import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerActivityResponseData,
  CreateBuyerActivityResponseDataFromJSON,
  CreateBuyerActivityResponseDataFromJSONTyped,
  CreateBuyerActivityResponseDataToJSON,
} from './CreateBuyerActivityResponseData.ts';

export interface CreateBuyerActivityResponse {
  data: CreateBuyerActivityResponseData;
}

export function CreateBuyerActivityResponseFromJSON(json: any): CreateBuyerActivityResponse {
  return CreateBuyerActivityResponseFromJSONTyped(json, false);
}

export function CreateBuyerActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerActivityResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerActivityResponseToJSON(value?: CreateBuyerActivityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerActivityResponseDataToJSON(value.data),
  };
}

