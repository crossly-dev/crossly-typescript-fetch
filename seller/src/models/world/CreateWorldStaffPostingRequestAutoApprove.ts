export interface CreateWorldStaffPostingRequestAutoApprove {
	minRep?: number | null;
	teamMembers?: boolean;
	previousWorkers?: boolean;
}
export function CreateWorldStaffPostingRequestAutoApproveFromJSON(json: any): CreateWorldStaffPostingRequestAutoApprove {
	return CreateWorldStaffPostingRequestAutoApproveFromJSONTyped(json, false);
}
export function CreateWorldStaffPostingRequestAutoApproveFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingRequestAutoApprove {
	if (json == null) return json;
	return {
		'minRep': json['minRep'] ?? undefined,
		'teamMembers': json['teamMembers'] ?? undefined,
		'previousWorkers': json['previousWorkers'] ?? undefined,
	};
}
export function CreateWorldStaffPostingRequestAutoApproveToJSON(value?: CreateWorldStaffPostingRequestAutoApprove | null): any {
	if (value == null) return value;
	return {
		'minRep': value.minRep,
		'teamMembers': value.teamMembers,
		'previousWorkers': value.previousWorkers,
	};
}
