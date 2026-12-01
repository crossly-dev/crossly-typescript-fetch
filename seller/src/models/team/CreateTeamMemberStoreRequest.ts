import { exists, mapValues } from '../../runtime.ts';
import {
  TeamMemberStoreResponseDataAccessLimits,
  TeamMemberStoreResponseDataAccessLimitsFromJSON,
  TeamMemberStoreResponseDataAccessLimitsFromJSONTyped,
  TeamMemberStoreResponseDataAccessLimitsToJSON,
} from '../common/TeamMemberStoreResponseDataAccessLimits.ts';

export interface CreateTeamMemberStoreRequest {
  store: string;
  /**
   * The permissions they hold here. Following a role: the role's are always held, these add to them (overrides).
   */
  permissions?: Array<string>;
  limits?: TeamMemberStoreResponseDataAccessLimits;
  /**
   * A saved team role to follow (team-custom-roles): its later edits reach this grant. null/absent = custom.
   */
  roleId?: string | null;
}

export function CreateTeamMemberStoreRequestFromJSON(json: any): CreateTeamMemberStoreRequest {
  return CreateTeamMemberStoreRequestFromJSONTyped(json, false);
}

export function CreateTeamMemberStoreRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamMemberStoreRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'store': json['store'],
    'permissions': !exists(json, 'permissions') ? undefined : json['permissions'],
    'limits': !exists(json, 'limits') ? undefined : TeamMemberStoreResponseDataAccessLimitsFromJSON(json['limits']),
    'roleId': !exists(json, 'roleId') ? undefined : json['roleId'],
  };
}

export function CreateTeamMemberStoreRequestToJSON(value?: CreateTeamMemberStoreRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'store': value.store,
    'permissions': value.permissions,
    'limits': TeamMemberStoreResponseDataAccessLimitsToJSON(value.limits),
    'roleId': value.roleId,
  };
}

