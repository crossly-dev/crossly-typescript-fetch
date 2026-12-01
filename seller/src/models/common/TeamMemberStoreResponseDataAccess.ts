import { exists, mapValues } from '../../runtime.ts';
import {
  TeamMemberStoreResponseDataAccessLimits,
  TeamMemberStoreResponseDataAccessLimitsFromJSON,
  TeamMemberStoreResponseDataAccessLimitsFromJSONTyped,
  TeamMemberStoreResponseDataAccessLimitsToJSON,
} from './TeamMemberStoreResponseDataAccessLimits.ts';

/**
 * null when they are not in this store yet (the page then adds them).
 */
export interface TeamMemberStoreResponseDataAccess {
  /**
   * null = the explicit "All current and future stores" entry.
   */
  storefrontId?: string | null;
  /**
   * The path key: the store id, or 'all'.
   */
  key: string;
  storeName: string;
  permissions: Array<string>;
  limits: TeamMemberStoreResponseDataAccessLimits;
  /**
   * The preset the permissions match (viewer…admin), null = custom.
   */
  preset?: string | null;
  presetLabel?: string | null;
  /**
   * A grant from before fine permissions (its catalogue scopes decide); saving it makes it explicit.
   */
  legacy: boolean;
  summary: string;
  updatedAt: string;
  /**
   * The saved team role it follows (team-custom-roles), with its name; null = not following one.
   */
  roleId?: string | null;
  roleName?: string | null;
  /**
   * What it holds on top of the role (empty when not following one).
   */
  overrides?: Array<string> | null;
}

export function TeamMemberStoreResponseDataAccessFromJSON(json: any): TeamMemberStoreResponseDataAccess {
  return TeamMemberStoreResponseDataAccessFromJSONTyped(json, false);
}

export function TeamMemberStoreResponseDataAccessFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseDataAccess {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'key': json['key'],
    'storeName': json['storeName'],
    'permissions': json['permissions'],
    'limits': TeamMemberStoreResponseDataAccessLimitsFromJSON(json['limits']),
    'preset': !exists(json, 'preset') ? undefined : json['preset'],
    'presetLabel': !exists(json, 'presetLabel') ? undefined : json['presetLabel'],
    'legacy': json['legacy'],
    'summary': json['summary'],
    'updatedAt': json['updatedAt'],
    'roleId': !exists(json, 'roleId') ? undefined : json['roleId'],
    'roleName': !exists(json, 'roleName') ? undefined : json['roleName'],
    'overrides': !exists(json, 'overrides') ? undefined : json['overrides'],
  };
}

export function TeamMemberStoreResponseDataAccessToJSON(value?: TeamMemberStoreResponseDataAccess | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'key': value.key,
    'storeName': value.storeName,
    'permissions': value.permissions,
    'limits': TeamMemberStoreResponseDataAccessLimitsToJSON(value.limits),
    'preset': value.preset,
    'presetLabel': value.presetLabel,
    'legacy': value.legacy,
    'summary': value.summary,
    'updatedAt': value.updatedAt,
    'roleId': value.roleId,
    'roleName': value.roleName,
    'overrides': value.overrides,
  };
}

