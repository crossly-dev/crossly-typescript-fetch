import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleDropResponseData,
  GetWholesaleDropResponseDataFromJSON,
  GetWholesaleDropResponseDataFromJSONTyped,
  GetWholesaleDropResponseDataToJSON,
} from './GetWholesaleDropResponseData.ts';

export interface GetWholesaleDropResponse {
  data: GetWholesaleDropResponseData;
}

export function GetWholesaleDropResponseFromJSON(json: any): GetWholesaleDropResponse {
  return GetWholesaleDropResponseFromJSONTyped(json, false);
}

export function GetWholesaleDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWholesaleDropResponseDataFromJSON(json['data']),
  };
}

export function GetWholesaleDropResponseToJSON(value?: GetWholesaleDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWholesaleDropResponseDataToJSON(value.data),
  };
}

