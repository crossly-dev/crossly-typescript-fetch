import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerBreakSpotHoldResponseData,
  CreateBuyerBreakSpotHoldResponseDataFromJSON,
  CreateBuyerBreakSpotHoldResponseDataFromJSONTyped,
  CreateBuyerBreakSpotHoldResponseDataToJSON,
} from './CreateBuyerBreakSpotHoldResponseData.ts';

export interface CreateBuyerBreakSpotHoldResponse {
  data: CreateBuyerBreakSpotHoldResponseData;
}

export function CreateBuyerBreakSpotHoldResponseFromJSON(json: any): CreateBuyerBreakSpotHoldResponse {
  return CreateBuyerBreakSpotHoldResponseFromJSONTyped(json, false);
}

export function CreateBuyerBreakSpotHoldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBreakSpotHoldResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerBreakSpotHoldResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerBreakSpotHoldResponseToJSON(value?: CreateBuyerBreakSpotHoldResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerBreakSpotHoldResponseDataToJSON(value.data),
  };
}

