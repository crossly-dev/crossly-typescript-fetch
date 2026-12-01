import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldSpaceRoleRequest,
  CreateWorldSpaceRoleRequestFromJSON,
  CreateWorldSpaceRoleRequestFromJSONTyped,
  CreateWorldSpaceRoleRequestToJSON,
} from './CreateWorldSpaceRoleRequest.ts';

export interface CreateWorldSpaceRoleResponse {
  data: CreateWorldSpaceRoleRequest;
}

export function CreateWorldSpaceRoleResponseFromJSON(json: any): CreateWorldSpaceRoleResponse {
  return CreateWorldSpaceRoleResponseFromJSONTyped(json, false);
}

export function CreateWorldSpaceRoleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRoleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldSpaceRoleRequestFromJSON(json['data']),
  };
}

export function CreateWorldSpaceRoleResponseToJSON(value?: CreateWorldSpaceRoleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldSpaceRoleRequestToJSON(value.data),
  };
}

