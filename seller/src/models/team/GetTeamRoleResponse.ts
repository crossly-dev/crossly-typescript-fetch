import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamRoleResponseData,
  GetTeamRoleResponseDataFromJSON,
  GetTeamRoleResponseDataFromJSONTyped,
  GetTeamRoleResponseDataToJSON,
} from './GetTeamRoleResponseData.ts';

export interface GetTeamRoleResponse {
  data: GetTeamRoleResponseData;
}

export function GetTeamRoleResponseFromJSON(json: any): GetTeamRoleResponse {
  return GetTeamRoleResponseFromJSONTyped(json, false);
}

export function GetTeamRoleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamRoleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTeamRoleResponseDataFromJSON(json['data']),
  };
}

export function GetTeamRoleResponseToJSON(value?: GetTeamRoleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTeamRoleResponseDataToJSON(value.data),
  };
}

