import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTeamRoleResponseDataFollowing,
  CreateTeamRoleResponseDataFollowingFromJSON,
  CreateTeamRoleResponseDataFollowingFromJSONTyped,
  CreateTeamRoleResponseDataFollowingToJSON,
} from './CreateTeamRoleResponseDataFollowing.ts';

export interface GetTeamRoleResponseData {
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

export function GetTeamRoleResponseDataFromJSON(json: any): GetTeamRoleResponseData {
  return GetTeamRoleResponseDataFromJSONTyped(json, false);
}

export function GetTeamRoleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamRoleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function GetTeamRoleResponseDataToJSON(value?: GetTeamRoleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

