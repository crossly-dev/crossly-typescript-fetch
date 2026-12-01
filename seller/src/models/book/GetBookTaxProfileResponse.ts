import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookTaxProfileResponseData,
  GetBookTaxProfileResponseDataFromJSON,
  GetBookTaxProfileResponseDataFromJSONTyped,
  GetBookTaxProfileResponseDataToJSON,
} from './GetBookTaxProfileResponseData.ts';

export interface GetBookTaxProfileResponse {
  data: GetBookTaxProfileResponseData;
}

export function GetBookTaxProfileResponseFromJSON(json: any): GetBookTaxProfileResponse {
  return GetBookTaxProfileResponseFromJSONTyped(json, false);
}

export function GetBookTaxProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookTaxProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBookTaxProfileResponseDataFromJSON(json['data']),
  };
}

export function GetBookTaxProfileResponseToJSON(value?: GetBookTaxProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBookTaxProfileResponseDataToJSON(value.data),
  };
}

