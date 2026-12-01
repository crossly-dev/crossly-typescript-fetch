import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldSpaceRoleRequest {
  userId: string;
  role: CreateWorldSpaceRoleRequestRoleEnum;
}

export enum CreateWorldSpaceRoleRequestRoleEnum {
  Member = 'member',
  Cohost = 'cohost'
}

export function CreateWorldSpaceRoleRequestFromJSON(json: any): CreateWorldSpaceRoleRequest {
  return CreateWorldSpaceRoleRequestFromJSONTyped(json, false);
}

export function CreateWorldSpaceRoleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRoleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'role': json['role'],
  };
}

export function CreateWorldSpaceRoleRequestToJSON(value?: CreateWorldSpaceRoleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'role': value.role,
  };
}

