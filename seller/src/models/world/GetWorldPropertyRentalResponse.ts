import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPropertyRentalResponseData,
  GetWorldPropertyRentalResponseDataFromJSON,
  GetWorldPropertyRentalResponseDataFromJSONTyped,
  GetWorldPropertyRentalResponseDataToJSON,
} from './GetWorldPropertyRentalResponseData.ts';

export interface GetWorldPropertyRentalResponse {
  data: GetWorldPropertyRentalResponseData;
}

export function GetWorldPropertyRentalResponseFromJSON(json: any): GetWorldPropertyRentalResponse {
  return GetWorldPropertyRentalResponseFromJSONTyped(json, false);
}

export function GetWorldPropertyRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPropertyRentalResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPropertyRentalResponseToJSON(value?: GetWorldPropertyRentalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPropertyRentalResponseDataToJSON(value.data),
  };
}

