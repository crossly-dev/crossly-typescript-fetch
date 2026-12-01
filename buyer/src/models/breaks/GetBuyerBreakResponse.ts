import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerBreakResponseData,
  GetBuyerBreakResponseDataFromJSON,
  GetBuyerBreakResponseDataFromJSONTyped,
  GetBuyerBreakResponseDataToJSON,
} from './GetBuyerBreakResponseData.ts';

export interface GetBuyerBreakResponse {
  data?: GetBuyerBreakResponseData | null;
}

export function GetBuyerBreakResponseFromJSON(json: any): GetBuyerBreakResponse {
  return GetBuyerBreakResponseFromJSONTyped(json, false);
}

export function GetBuyerBreakResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBreakResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerBreakResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerBreakResponseToJSON(value?: GetBuyerBreakResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerBreakResponseDataToJSON(value.data),
  };
}

