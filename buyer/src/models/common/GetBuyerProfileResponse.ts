import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerProfileResponseData,
  GetBuyerProfileResponseDataFromJSON,
  GetBuyerProfileResponseDataFromJSONTyped,
  GetBuyerProfileResponseDataToJSON,
} from './GetBuyerProfileResponseData.ts';

export interface GetBuyerProfileResponse {
  data: GetBuyerProfileResponseData;
}

export function GetBuyerProfileResponseFromJSON(json: any): GetBuyerProfileResponse {
  return GetBuyerProfileResponseFromJSONTyped(json, false);
}

export function GetBuyerProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerProfileResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerProfileResponseToJSON(value?: GetBuyerProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerProfileResponseDataToJSON(value.data),
  };
}

