import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalResponseData,
  GetRentalResponseDataFromJSON,
  GetRentalResponseDataFromJSONTyped,
  GetRentalResponseDataToJSON,
} from './GetRentalResponseData.ts';

export interface GetRentalResponse {
  data: GetRentalResponseData;
}

export function GetRentalResponseFromJSON(json: any): GetRentalResponse {
  return GetRentalResponseFromJSONTyped(json, false);
}

export function GetRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetRentalResponseDataFromJSON(json['data']),
  };
}

export function GetRentalResponseToJSON(value?: GetRentalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetRentalResponseDataToJSON(value.data),
  };
}

