export interface ListFundingApprovalsItemApprovals {
	approverUserId: string;
	decision: ListFundingApprovalsItemApprovalsDecisionEnum;
	note?: string | null;
	at: string;
}
export enum ListFundingApprovalsItemApprovalsDecisionEnum {
	Reject = 'reject',
	Approve = 'approve'
}
export function ListFundingApprovalsItemApprovalsFromJSON(json: any): ListFundingApprovalsItemApprovals {
	return ListFundingApprovalsItemApprovalsFromJSONTyped(json, false);
}
export function ListFundingApprovalsItemApprovalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingApprovalsItemApprovals {
	if (json == null) return json;
	return {
		'approverUserId': json['approverUserId'],
		'decision': json['decision'],
		'note': json['note'] ?? undefined,
		'at': json['at'],
	};
}
export function ListFundingApprovalsItemApprovalsToJSON(value?: ListFundingApprovalsItemApprovals | null): any {
	if (value == null) return value;
	return {
		'approverUserId': value.approverUserId,
		'decision': value.decision,
		'note': value.note,
		'at': value.at,
	};
}
