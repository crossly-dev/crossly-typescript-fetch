import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerOrderTipResponseData,
  CreateBuyerOrderTipResponseDataFromJSON,
  CreateBuyerOrderTipResponseDataFromJSONTyped,
  CreateBuyerOrderTipResponseDataToJSON,
} from './CreateBuyerOrderTipResponseData.ts';

export interface CreateBuyerOrderTipResponse {
  data: CreateBuyerOrderTipResponseData;
}

export function CreateBuyerOrderTipResponseFromJSON(json: any): CreateBuyerOrderTipResponse {
  return CreateBuyerOrderTipResponseFromJSONTyped(json, false);
}

export function CreateBuyerOrderTipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderTipResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerOrderTipResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerOrderTipResponseToJSON(value?: CreateBuyerOrderTipResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerOrderTipResponseDataToJSON(value.data),
  };
}

