import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialSceneGrantRequest {
  userId: string;
  role?: CreateSpatialSceneGrantRequestRoleEnum;
}

export enum CreateSpatialSceneGrantRequestRoleEnum {
  Staff = 'staff',
  Visitor = 'visitor'
}

export function CreateSpatialSceneGrantRequestFromJSON(json: any): CreateSpatialSceneGrantRequest {
  return CreateSpatialSceneGrantRequestFromJSONTyped(json, false);
}

export function CreateSpatialSceneGrantRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneGrantRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'role': !exists(json, 'role') ? undefined : json['role'],
  };
}

export function CreateSpatialSceneGrantRequestToJSON(value?: CreateSpatialSceneGrantRequest | null): any {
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

