import { exists } from '../../runtime.ts';
import { UpdateTeamMemberGovernanceRequestWorkingHours, UpdateTeamMemberGovernanceRequestWorkingHoursFromJSON, UpdateTeamMemberGovernanceRequestWorkingHoursToJSON } from './UpdateTeamMemberGovernanceRequestWorkingHours.ts';
export interface UpdateTeamMemberGovernanceRequest {
	/** When their access ends (ISO 8601, in the future); null = no end date. */
	accessExpiresAt?: string | null;
	workingHours?: UpdateTeamMemberGovernanceRequestWorkingHours | null;
}
export function UpdateTeamMemberGovernanceRequestFromJSON(json: any): UpdateTeamMemberGovernanceRequest {
	return UpdateTeamMemberGovernanceRequestFromJSONTyped(json, false);
}
export function UpdateTeamMemberGovernanceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamMemberGovernanceRequest {
	if (json == null) return json;
	return {
		'accessExpiresAt': json['accessExpiresAt'] ?? undefined,
		'workingHours': !exists(json, 'workingHours') ? undefined : UpdateTeamMemberGovernanceRequestWorkingHoursFromJSON(json['workingHours']),
	};
}
export function UpdateTeamMemberGovernanceRequestToJSON(value?: UpdateTeamMemberGovernanceRequest | null): any {
	if (value == null) return value;
	return {
		'accessExpiresAt': value.accessExpiresAt,
		'workingHours': UpdateTeamMemberGovernanceRequestWorkingHoursToJSON(value.workingHours),
	};
}
