import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTeamRoleResponseData,
  CreateTeamRoleResponseDataFromJSON,
  CreateTeamRoleResponseDataFromJSONTyped,
  CreateTeamRoleResponseDataToJSON,
} from './CreateTeamRoleResponseData.ts';

export interface CreateTeamRoleResponse {
  data: CreateTeamRoleResponseData;
}

export function CreateTeamRoleResponseFromJSON(json: any): CreateTeamRoleResponse {
  return CreateTeamRoleResponseFromJSONTyped(json, false);
}

export function CreateTeamRoleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRoleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTeamRoleResponseDataFromJSON(json['data']),
  };
}

export function CreateTeamRoleResponseToJSON(value?: CreateTeamRoleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTeamRoleResponseDataToJSON(value.data),
  };
}

