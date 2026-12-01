import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerBoardResponseData,
  CreateBuyerBoardResponseDataFromJSON,
  CreateBuyerBoardResponseDataFromJSONTyped,
  CreateBuyerBoardResponseDataToJSON,
} from './CreateBuyerBoardResponseData.ts';

export interface CreateBuyerBoardResponse {
  data: CreateBuyerBoardResponseData;
}

export function CreateBuyerBoardResponseFromJSON(json: any): CreateBuyerBoardResponse {
  return CreateBuyerBoardResponseFromJSONTyped(json, false);
}

export function CreateBuyerBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBoardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerBoardResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerBoardResponseToJSON(value?: CreateBuyerBoardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerBoardResponseDataToJSON(value.data),
  };
}

