import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTeamRoleResponseDataFailed,
  CreateTeamRoleResponseDataFailedFromJSON,
  CreateTeamRoleResponseDataFailedFromJSONTyped,
  CreateTeamRoleResponseDataFailedToJSON,
} from './CreateTeamRoleResponseDataFailed.ts';
import {
  CreateTeamRoleResponseDataFollowing,
  CreateTeamRoleResponseDataFollowingFromJSON,
  CreateTeamRoleResponseDataFollowingFromJSONTyped,
  CreateTeamRoleResponseDataFollowingToJSON,
} from './CreateTeamRoleResponseDataFollowing.ts';

export interface CreateTeamRoleResponseData {
  /**
   * Followers the edit rewrote, and any it could not (Atlas refused): those keep their old permissions.
   */
  propagated: number;
  failed: Array<CreateTeamRoleResponseDataFailed>;
  /**
   * The grants following it that the caller may see (every one for the owner).
   */
  following: Array<CreateTeamRoleResponseDataFollowing>;
  canEdit: boolean;
  id: string;
  name: string;
  description?: string | null;
  permissions: Array<string>;
  /**
   * Live store grants following it.
   */
  followers: number;
  summary: string;
  createdAt: string;
  updatedAt: string;
}

export function CreateTeamRoleResponseDataFromJSON(json: any): CreateTeamRoleResponseData {
  return CreateTeamRoleResponseDataFromJSONTyped(json, false);
}

export function CreateTeamRoleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRoleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'propagated': json['propagated'],
    'failed': ((json['failed'] as Array<any>).map(CreateTeamRoleResponseDataFailedFromJSON)),
    'following': ((json['following'] as Array<any>).map(CreateTeamRoleResponseDataFollowingFromJSON)),
    'canEdit': json['canEdit'],
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'permissions': json['permissions'],
    'followers': json['followers'],
    'summary': json['summary'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function CreateTeamRoleResponseDataToJSON(value?: CreateTeamRoleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'propagated': value.propagated,
    'failed': ((value.failed as Array<any>).map(CreateTeamRoleResponseDataFailedToJSON)),
    'following': ((value.following as Array<any>).map(CreateTeamRoleResponseDataFollowingToJSON)),
    'canEdit': value.canEdit,
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'permissions': value.permissions,
    'followers': value.followers,
    'summary': value.summary,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

