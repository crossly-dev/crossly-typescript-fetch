import { TeamMemberStoreResponseDataAccessLimits, TeamMemberStoreResponseDataAccessLimitsFromJSON, TeamMemberStoreResponseDataAccessLimitsToJSON } from './TeamMemberStoreResponseDataAccessLimits.ts';
/** For a delegating teammate: the most they can give here (null = the owner, no ceiling). */
export interface TeamMemberStoreResponseDataCeiling {
	permissions: Array<string>;
	limits: TeamMemberStoreResponseDataAccessLimits;
}
export function TeamMemberStoreResponseDataCeilingFromJSON(json: any): TeamMemberStoreResponseDataCeiling {
	return TeamMemberStoreResponseDataCeilingFromJSONTyped(json, false);
}
export function TeamMemberStoreResponseDataCeilingFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseDataCeiling {
	if (json == null) return json;
	return {
		'permissions': json['permissions'],
		'limits': TeamMemberStoreResponseDataAccessLimitsFromJSON(json['limits']),
	};
}
export function TeamMemberStoreResponseDataCeilingToJSON(value?: TeamMemberStoreResponseDataCeiling | null): any {
	if (value == null) return value;
	return {
		'permissions': value.permissions,
		'limits': TeamMemberStoreResponseDataAccessLimitsToJSON(value.limits),
	};
}
