import { exists, mapValues } from '../../runtime.ts';
import {
  GetHubSetupResponseData,
  GetHubSetupResponseDataFromJSON,
  GetHubSetupResponseDataFromJSONTyped,
  GetHubSetupResponseDataToJSON,
} from './GetHubSetupResponseData.ts';

export interface GetHubSetupResponse {
  data: GetHubSetupResponseData;
}

export function GetHubSetupResponseFromJSON(json: any): GetHubSetupResponse {
  return GetHubSetupResponseFromJSONTyped(json, false);
}

export function GetHubSetupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubSetupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetHubSetupResponseDataFromJSON(json['data']),
  };
}

export function GetHubSetupResponseToJSON(value?: GetHubSetupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetHubSetupResponseDataToJSON(value.data),
  };
}

