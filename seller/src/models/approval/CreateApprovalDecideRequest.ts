export interface CreateApprovalDecideRequest {
	/** approved (or approve) goes ahead; rejected (or reject) does not. */
	decision: CreateApprovalDecideRequestDecisionEnum;
	/** Optional note: kept with a workflow decision, the reason of a dismissed detected event. */
	note?: string | null;
	/** detected_event + approved only: the inventory item the ask is about. */
	itemId?: string;
}
export enum CreateApprovalDecideRequestDecisionEnum {
	Approved = 'approved',
	Rejected = 'rejected',
	Approve = 'approve',
	Reject = 'reject'
}
export function CreateApprovalDecideRequestFromJSON(json: any): CreateApprovalDecideRequest {
	return CreateApprovalDecideRequestFromJSONTyped(json, false);
}
export function CreateApprovalDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideRequest {
	if (json == null) return json;
	return {
		'decision': json['decision'],
		'note': json['note'] ?? undefined,
		'itemId': json['itemId'] ?? undefined,
	};
}
export function CreateApprovalDecideRequestToJSON(value?: CreateApprovalDecideRequest | null): any {
	if (value == null) return value;
	return {
		'decision': value.decision,
		'note': value.note,
		'itemId': value.itemId,
	};
}
