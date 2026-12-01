import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteTeamRoleResponseData,
  DeleteTeamRoleResponseDataFromJSON,
  DeleteTeamRoleResponseDataFromJSONTyped,
  DeleteTeamRoleResponseDataToJSON,
} from './DeleteTeamRoleResponseData.ts';

export interface DeleteTeamRoleResponse {
  data: DeleteTeamRoleResponseData;
}

export function DeleteTeamRoleResponseFromJSON(json: any): DeleteTeamRoleResponse {
  return DeleteTeamRoleResponseFromJSONTyped(json, false);
}

export function DeleteTeamRoleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteTeamRoleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteTeamRoleResponseDataFromJSON(json['data']),
  };
}

export function DeleteTeamRoleResponseToJSON(value?: DeleteTeamRoleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteTeamRoleResponseDataToJSON(value.data),
  };
}

