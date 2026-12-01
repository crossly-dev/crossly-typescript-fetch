export interface WorldStaffPostingResponseDataAutoApprove {
	/** Approve an applicant whose worker reputation is at least this many tenths of a star (42 = 4.2). */
	minRep?: number | null;
	/** Approve the employer's own team members straight away. */
	teamMembers?: boolean | null;
	/** Approve people who have worked a shift for this employer before (and were not a no-show). */
	previousWorkers?: boolean | null;
}
export function WorldStaffPostingResponseDataAutoApproveFromJSON(json: any): WorldStaffPostingResponseDataAutoApprove {
	return WorldStaffPostingResponseDataAutoApproveFromJSONTyped(json, false);
}
export function WorldStaffPostingResponseDataAutoApproveFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataAutoApprove {
	if (json == null) return json;
	return {
		'minRep': json['minRep'] ?? undefined,
		'teamMembers': json['teamMembers'] ?? undefined,
		'previousWorkers': json['previousWorkers'] ?? undefined,
	};
}
export function WorldStaffPostingResponseDataAutoApproveToJSON(value?: WorldStaffPostingResponseDataAutoApprove | null): any {
	if (value == null) return value;
	return {
		'minRep': value.minRep,
		'teamMembers': value.teamMembers,
		'previousWorkers': value.previousWorkers,
	};
}
