import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStreetFundResponseData,
  GetWorldStreetFundResponseDataFromJSON,
  GetWorldStreetFundResponseDataFromJSONTyped,
  GetWorldStreetFundResponseDataToJSON,
} from './GetWorldStreetFundResponseData.ts';

export interface GetWorldStreetFundResponse {
  data: GetWorldStreetFundResponseData;
}

export function GetWorldStreetFundResponseFromJSON(json: any): GetWorldStreetFundResponse {
  return GetWorldStreetFundResponseFromJSONTyped(json, false);
}

export function GetWorldStreetFundResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetFundResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldStreetFundResponseDataFromJSON(json['data']),
  };
}

export function GetWorldStreetFundResponseToJSON(value?: GetWorldStreetFundResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldStreetFundResponseDataToJSON(value.data),
  };
}

