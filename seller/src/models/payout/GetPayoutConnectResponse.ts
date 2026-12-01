import { exists, mapValues } from '../../runtime.ts';
import {
  GetPayoutConnectResponseData,
  GetPayoutConnectResponseDataFromJSON,
  GetPayoutConnectResponseDataFromJSONTyped,
  GetPayoutConnectResponseDataToJSON,
} from './GetPayoutConnectResponseData.ts';

export interface GetPayoutConnectResponse {
  data: GetPayoutConnectResponseData;
}

export function GetPayoutConnectResponseFromJSON(json: any): GetPayoutConnectResponse {
  return GetPayoutConnectResponseFromJSONTyped(json, false);
}

export function GetPayoutConnectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutConnectResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPayoutConnectResponseDataFromJSON(json['data']),
  };
}

export function GetPayoutConnectResponseToJSON(value?: GetPayoutConnectResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPayoutConnectResponseDataToJSON(value.data),
  };
}

