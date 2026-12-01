export interface UpdateInboxConversationRequest {
	isRead?: boolean;
	status?: UpdateInboxConversationRequestStatusEnum;
	/** Assign to the owner or an active teammate; null = unassign (team permission inbox.assign). */
	assigneeUserId?: string | null;
	/** Snooze until then (at most SNOOZE_MAX_DAYS ahead); null = bring it back now. */
	snoozedUntil?: string | null;
}
export enum UpdateInboxConversationRequestStatusEnum {
	Open = 'open',
	Closed = 'closed',
	Replied = 'replied',
	Spam = 'spam'
}
export function UpdateInboxConversationRequestFromJSON(json: any): UpdateInboxConversationRequest {
	return UpdateInboxConversationRequestFromJSONTyped(json, false);
}
export function UpdateInboxConversationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxConversationRequest {
	if (json == null) return json;
	return {
		'isRead': json['isRead'] ?? undefined,
		'status': json['status'] ?? undefined,
		'assigneeUserId': json['assigneeUserId'] ?? undefined,
		'snoozedUntil': json['snoozedUntil'] ?? undefined,
	};
}
export function UpdateInboxConversationRequestToJSON(value?: UpdateInboxConversationRequest | null): any {
	if (value == null) return value;
	return {
		'isRead': value.isRead,
		'status': value.status,
		'assigneeUserId': value.assigneeUserId,
		'snoozedUntil': value.snoozedUntil,
	};
}
