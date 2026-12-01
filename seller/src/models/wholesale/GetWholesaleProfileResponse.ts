import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleProfileResponseData,
  GetWholesaleProfileResponseDataFromJSON,
  GetWholesaleProfileResponseDataFromJSONTyped,
  GetWholesaleProfileResponseDataToJSON,
} from './GetWholesaleProfileResponseData.ts';

export interface GetWholesaleProfileResponse {
  data: GetWholesaleProfileResponseData;
}

export function GetWholesaleProfileResponseFromJSON(json: any): GetWholesaleProfileResponse {
  return GetWholesaleProfileResponseFromJSONTyped(json, false);
}

export function GetWholesaleProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWholesaleProfileResponseDataFromJSON(json['data']),
  };
}

export function GetWholesaleProfileResponseToJSON(value?: GetWholesaleProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWholesaleProfileResponseDataToJSON(value.data),
  };
}

