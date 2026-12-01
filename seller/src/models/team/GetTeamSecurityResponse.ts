import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamSecurityResponseData,
  GetTeamSecurityResponseDataFromJSON,
  GetTeamSecurityResponseDataFromJSONTyped,
  GetTeamSecurityResponseDataToJSON,
} from './GetTeamSecurityResponseData.ts';

export interface GetTeamSecurityResponse {
  data: GetTeamSecurityResponseData;
}

export function GetTeamSecurityResponseFromJSON(json: any): GetTeamSecurityResponse {
  return GetTeamSecurityResponseFromJSONTyped(json, false);
}

export function GetTeamSecurityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamSecurityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTeamSecurityResponseDataFromJSON(json['data']),
  };
}

export function GetTeamSecurityResponseToJSON(value?: GetTeamSecurityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTeamSecurityResponseDataToJSON(value.data),
  };
}

