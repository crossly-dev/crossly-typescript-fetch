import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPassportResponseData,
  GetBuyerPassportResponseDataFromJSON,
  GetBuyerPassportResponseDataFromJSONTyped,
  GetBuyerPassportResponseDataToJSON,
} from './GetBuyerPassportResponseData.ts';

export interface GetBuyerPassportResponse {
  data: GetBuyerPassportResponseData;
}

export function GetBuyerPassportResponseFromJSON(json: any): GetBuyerPassportResponse {
  return GetBuyerPassportResponseFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerPassportResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerPassportResponseToJSON(value?: GetBuyerPassportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerPassportResponseDataToJSON(value.data),
  };
}

