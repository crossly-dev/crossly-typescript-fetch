import { exists } from '../../runtime.ts';
import { TeamMemberStoreResponseDataAccessLimits, TeamMemberStoreResponseDataAccessLimitsFromJSON, TeamMemberStoreResponseDataAccessLimitsToJSON } from '../common/TeamMemberStoreResponseDataAccessLimits.ts';
export interface UpdateTeamMemberStoreRequest {
	/** The permissions they hold here. Following a role: the role's are always held, these add to them (overrides). */
	permissions?: Array<string>;
	limits?: TeamMemberStoreResponseDataAccessLimits;
	/** A saved team role to follow (team-custom-roles): its later edits reach this grant. null/absent = custom. */
	roleId?: string | null;
}
export function UpdateTeamMemberStoreRequestFromJSON(json: any): UpdateTeamMemberStoreRequest {
	return UpdateTeamMemberStoreRequestFromJSONTyped(json, false);
}
export function UpdateTeamMemberStoreRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamMemberStoreRequest {
	if (json == null) return json;
	return {
		'permissions': json['permissions'] ?? undefined,
		'limits': !exists(json, 'limits') ? undefined : TeamMemberStoreResponseDataAccessLimitsFromJSON(json['limits']),
		'roleId': json['roleId'] ?? undefined,
	};
}
export function UpdateTeamMemberStoreRequestToJSON(value?: UpdateTeamMemberStoreRequest | null): any {
	if (value == null) return value;
	return {
		'permissions': value.permissions,
		'limits': TeamMemberStoreResponseDataAccessLimitsToJSON(value.limits),
		'roleId': value.roleId,
	};
}
