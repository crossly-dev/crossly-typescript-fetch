import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialSceneInviteRequest {
  role?: CreateSpatialSceneInviteRequestRoleEnum;
  /**
   * Null means it never expires — a deliberate choice, not a default.
   */
  expiresInHours?: number | null;
}

export enum CreateSpatialSceneInviteRequestRoleEnum {
  Staff = 'staff',
  Visitor = 'visitor'
}

export function CreateSpatialSceneInviteRequestFromJSON(json: any): CreateSpatialSceneInviteRequest {
  return CreateSpatialSceneInviteRequestFromJSONTyped(json, false);
}

export function CreateSpatialSceneInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneInviteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'role': !exists(json, 'role') ? undefined : json['role'],
    'expiresInHours': !exists(json, 'expiresInHours') ? undefined : json['expiresInHours'],
  };
}

export function CreateSpatialSceneInviteRequestToJSON(value?: CreateSpatialSceneInviteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'role': value.role,
    'expiresInHours': value.expiresInHours,
  };
}

