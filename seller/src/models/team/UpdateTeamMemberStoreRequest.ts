import { exists, mapValues } from '../../runtime.ts';
import {
  TeamMemberStoreResponseDataAccessLimits,
  TeamMemberStoreResponseDataAccessLimitsFromJSON,
  TeamMemberStoreResponseDataAccessLimitsFromJSONTyped,
  TeamMemberStoreResponseDataAccessLimitsToJSON,
} from '../common/TeamMemberStoreResponseDataAccessLimits.ts';

export interface UpdateTeamMemberStoreRequest {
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

export function UpdateTeamMemberStoreRequestFromJSON(json: any): UpdateTeamMemberStoreRequest {
  return UpdateTeamMemberStoreRequestFromJSONTyped(json, false);
}

export function UpdateTeamMemberStoreRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamMemberStoreRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'permissions': !exists(json, 'permissions') ? undefined : json['permissions'],
    'limits': !exists(json, 'limits') ? undefined : TeamMemberStoreResponseDataAccessLimitsFromJSON(json['limits']),
    'roleId': !exists(json, 'roleId') ? undefined : json['roleId'],
  };
}

export function UpdateTeamMemberStoreRequestToJSON(value?: UpdateTeamMemberStoreRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'permissions': value.permissions,
    'limits': TeamMemberStoreResponseDataAccessLimitsToJSON(value.limits),
    'roleId': value.roleId,
  };
}

