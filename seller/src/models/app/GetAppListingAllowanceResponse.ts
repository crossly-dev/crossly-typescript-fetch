import { exists, mapValues } from '../../runtime.ts';
import {
  GetAppListingAllowanceResponseData,
  GetAppListingAllowanceResponseDataFromJSON,
  GetAppListingAllowanceResponseDataFromJSONTyped,
  GetAppListingAllowanceResponseDataToJSON,
} from './GetAppListingAllowanceResponseData.ts';

export interface GetAppListingAllowanceResponse {
  data: GetAppListingAllowanceResponseData;
}

export function GetAppListingAllowanceResponseFromJSON(json: any): GetAppListingAllowanceResponse {
  return GetAppListingAllowanceResponseFromJSONTyped(json, false);
}

export function GetAppListingAllowanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAppListingAllowanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAppListingAllowanceResponseDataFromJSON(json['data']),
  };
}

export function GetAppListingAllowanceResponseToJSON(value?: GetAppListingAllowanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAppListingAllowanceResponseDataToJSON(value.data),
  };
}

