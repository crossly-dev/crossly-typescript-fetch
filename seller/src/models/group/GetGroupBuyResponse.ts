import { exists, mapValues } from '../../runtime.ts';
import {
  GetGroupBuyResponseData,
  GetGroupBuyResponseDataFromJSON,
  GetGroupBuyResponseDataFromJSONTyped,
  GetGroupBuyResponseDataToJSON,
} from './GetGroupBuyResponseData.ts';

export interface GetGroupBuyResponse {
  data: GetGroupBuyResponseData;
}

export function GetGroupBuyResponseFromJSON(json: any): GetGroupBuyResponse {
  return GetGroupBuyResponseFromJSONTyped(json, false);
}

export function GetGroupBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGroupBuyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetGroupBuyResponseDataFromJSON(json['data']),
  };
}

export function GetGroupBuyResponseToJSON(value?: GetGroupBuyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetGroupBuyResponseDataToJSON(value.data),
  };
}

