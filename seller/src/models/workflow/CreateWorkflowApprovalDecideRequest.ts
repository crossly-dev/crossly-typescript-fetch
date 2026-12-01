export interface CreateWorkflowApprovalDecideRequest {
	/** approved (or approve) continues down "approved"; rejected (or reject) down "rejected". */
	decision: CreateWorkflowApprovalDecideRequestDecisionEnum;
	/** Optional note, available to later nodes. */
	note?: string | null;
}
export enum CreateWorkflowApprovalDecideRequestDecisionEnum {
	Approved = 'approved',
	Rejected = 'rejected',
	Approve = 'approve',
	Reject = 'reject'
}
export function CreateWorkflowApprovalDecideRequestFromJSON(json: any): CreateWorkflowApprovalDecideRequest {
	return CreateWorkflowApprovalDecideRequestFromJSONTyped(json, false);
}
export function CreateWorkflowApprovalDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowApprovalDecideRequest {
	if (json == null) return json;
	return {
		'decision': json['decision'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateWorkflowApprovalDecideRequestToJSON(value?: CreateWorkflowApprovalDecideRequest | null): any {
	if (value == null) return value;
	return {
		'decision': value.decision,
		'note': value.note,
	};
}
