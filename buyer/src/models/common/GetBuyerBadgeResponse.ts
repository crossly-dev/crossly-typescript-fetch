import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerBadgeResponseData,
  GetBuyerBadgeResponseDataFromJSON,
  GetBuyerBadgeResponseDataFromJSONTyped,
  GetBuyerBadgeResponseDataToJSON,
} from './GetBuyerBadgeResponseData.ts';

export interface GetBuyerBadgeResponse {
  data: GetBuyerBadgeResponseData;
}

export function GetBuyerBadgeResponseFromJSON(json: any): GetBuyerBadgeResponse {
  return GetBuyerBadgeResponseFromJSONTyped(json, false);
}

export function GetBuyerBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBadgeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerBadgeResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerBadgeResponseToJSON(value?: GetBuyerBadgeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerBadgeResponseDataToJSON(value.data),
  };
}

