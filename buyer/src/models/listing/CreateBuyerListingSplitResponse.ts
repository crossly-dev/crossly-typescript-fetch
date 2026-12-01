import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerListingSplitResponseData,
  CreateBuyerListingSplitResponseDataFromJSON,
  CreateBuyerListingSplitResponseDataFromJSONTyped,
  CreateBuyerListingSplitResponseDataToJSON,
} from './CreateBuyerListingSplitResponseData.ts';

export interface CreateBuyerListingSplitResponse {
  data: CreateBuyerListingSplitResponseData;
}

export function CreateBuyerListingSplitResponseFromJSON(json: any): CreateBuyerListingSplitResponse {
  return CreateBuyerListingSplitResponseFromJSONTyped(json, false);
}

export function CreateBuyerListingSplitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerListingSplitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerListingSplitResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerListingSplitResponseToJSON(value?: CreateBuyerListingSplitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerListingSplitResponseDataToJSON(value.data),
  };
}

