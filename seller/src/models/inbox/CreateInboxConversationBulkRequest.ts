export interface CreateInboxConversationBulkRequest {
	conversationIds: Array<string>;
	action: CreateInboxConversationBulkRequestActionEnum;
	/** assign: the owner or an active teammate. */
	assigneeUserId?: string;
	/** snooze: until when. */
	snoozedUntil?: string;
}
export enum CreateInboxConversationBulkRequestActionEnum {
	Delete = 'delete',
	MarkRead = 'mark_read',
	MarkUnread = 'mark_unread',
	Assign = 'assign',
	Unassign = 'unassign',
	Snooze = 'snooze',
	Unsnooze = 'unsnooze'
}
export function CreateInboxConversationBulkRequestFromJSON(json: any): CreateInboxConversationBulkRequest {
	return CreateInboxConversationBulkRequestFromJSONTyped(json, false);
}
export function CreateInboxConversationBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationBulkRequest {
	if (json == null) return json;
	return {
		'conversationIds': json['conversationIds'],
		'action': json['action'],
		'assigneeUserId': json['assigneeUserId'] ?? undefined,
		'snoozedUntil': json['snoozedUntil'] ?? undefined,
	};
}
export function CreateInboxConversationBulkRequestToJSON(value?: CreateInboxConversationBulkRequest | null): any {
	if (value == null) return value;
	return {
		'conversationIds': value.conversationIds,
		'action': value.action,
		'assigneeUserId': value.assigneeUserId,
		'snoozedUntil': value.snoozedUntil,
	};
}
