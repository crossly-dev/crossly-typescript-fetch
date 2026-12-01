/** An action waiting on the buyer's "yes" (a return, a dispute, a cancel request) — orders.ts. */
export interface CreateBuyerAgentSessionResponseBriefPending {
	kind: CreateBuyerAgentSessionResponseBriefPendingKindEnum;
	purchaseId: string;
	title: string;
	reason: string;
	note: string;
	sellerHandle?: string | null;
}
export enum CreateBuyerAgentSessionResponseBriefPendingKindEnum {
	Cancel = 'cancel',
	Return = 'return',
	Dispute = 'dispute'
}
export function CreateBuyerAgentSessionResponseBriefPendingFromJSON(json: any): CreateBuyerAgentSessionResponseBriefPending {
	return CreateBuyerAgentSessionResponseBriefPendingFromJSONTyped(json, false);
}
export function CreateBuyerAgentSessionResponseBriefPendingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionResponseBriefPending {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'purchaseId': json['purchaseId'],
		'title': json['title'],
		'reason': json['reason'],
		'note': json['note'],
		'sellerHandle': json['sellerHandle'] ?? undefined,
	};
}
export function CreateBuyerAgentSessionResponseBriefPendingToJSON(value?: CreateBuyerAgentSessionResponseBriefPending | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'purchaseId': value.purchaseId,
		'title': value.title,
		'reason': value.reason,
		'note': value.note,
		'sellerHandle': value.sellerHandle,
	};
}
