export interface ListAutomationActivityEventsItem {
	id: string;
	/** ISO time the step ran. */
	at: string;
	platform?: string | null;
	action: ListAutomationActivityEventsItemActionEnum;
	status: ListAutomationActivityEventsItemStatusEnum;
	count: number;
	listingId?: string | null;
	listingTitle?: string | null;
	/** Who was followed / unfollowed (a marketplace username). */
	target?: string | null;
	reason?: string | null;
	reasonLabel?: string | null;
	error?: string | null;
	workflowId?: string | null;
	workflowName?: string | null;
	runId?: string | null;
}
export enum ListAutomationActivityEventsItemActionEnum {
	Relist = 'relist',
	Bump = 'bump',
	OfferSent = 'offer_sent',
	SelfShare = 'self_share',
	CommunityShare = 'community_share',
	PartyShare = 'party_share',
	Follow = 'follow',
	Unfollow = 'unfollow'
}/**
*/
export enum ListAutomationActivityEventsItemStatusEnum {
	Skipped = 'skipped',
	Failed = 'failed',
	Done = 'done'
}
export function ListAutomationActivityEventsItemFromJSON(json: any): ListAutomationActivityEventsItem {
	return ListAutomationActivityEventsItemFromJSONTyped(json, false);
}
export function ListAutomationActivityEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationActivityEventsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'at': json['at'],
		'platform': json['platform'] ?? undefined,
		'action': json['action'],
		'status': json['status'],
		'count': json['count'],
		'listingId': json['listingId'] ?? undefined,
		'listingTitle': json['listingTitle'] ?? undefined,
		'target': json['target'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'reasonLabel': json['reasonLabel'] ?? undefined,
		'error': json['error'] ?? undefined,
		'workflowId': json['workflowId'] ?? undefined,
		'workflowName': json['workflowName'] ?? undefined,
		'runId': json['runId'] ?? undefined,
	};
}
export function ListAutomationActivityEventsItemToJSON(value?: ListAutomationActivityEventsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'at': value.at,
		'platform': value.platform,
		'action': value.action,
		'status': value.status,
		'count': value.count,
		'listingId': value.listingId,
		'listingTitle': value.listingTitle,
		'target': value.target,
		'reason': value.reason,
		'reasonLabel': value.reasonLabel,
		'error': value.error,
		'workflowId': value.workflowId,
		'workflowName': value.workflowName,
		'runId': value.runId,
	};
}
