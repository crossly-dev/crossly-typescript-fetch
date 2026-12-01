import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerTogetherResponseData,
  CreateBuyerTogetherResponseDataFromJSON,
  CreateBuyerTogetherResponseDataFromJSONTyped,
  CreateBuyerTogetherResponseDataToJSON,
} from './CreateBuyerTogetherResponseData.ts';

export interface CreateBuyerTogetherResponse {
  data: CreateBuyerTogetherResponseData;
}

export function CreateBuyerTogetherResponseFromJSON(json: any): CreateBuyerTogetherResponse {
  return CreateBuyerTogetherResponseFromJSONTyped(json, false);
}

export function CreateBuyerTogetherResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerTogetherResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerTogetherResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerTogetherResponseToJSON(value?: CreateBuyerTogetherResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerTogetherResponseDataToJSON(value.data),
  };
}

