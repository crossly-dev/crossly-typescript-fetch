import { exists } from '../../runtime.ts';
export interface ListInboxItem {
	canSendOffer: boolean;
	id: string;
	createdAt: Date;
	userId: string;
	platform: string;
	accountSlot: number;
	status: string;
	source?: string | null;
	labels: Array<string>;
	inventoryItemId?: string | null;
	listingId?: string | null;
	platformListingId?: string | null;
	buyerUsername?: string | null;
	orderId?: string | null;
	platformConversationId: string;
	buyerPlatformId?: string | null;
	buyerAvatarUrl?: string | null;
	subject?: string | null;
	isRead: boolean;
	isHidden: boolean;
	hasOffer: boolean;
	offerAmount?: string | null;
	offerStatus?: string | null;
	platformConversationUrl?: string | null;
	lastMessageAt?: Date | null;
	supersededAt?: Date | null;
	isStarred: boolean;
	assigneeUserId?: string | null;
	snoozedUntil?: Date | null;
	firstUnansweredAt?: Date | null;
}
export function ListInboxItemFromJSON(json: any): ListInboxItem {
	return ListInboxItemFromJSONTyped(json, false);
}
export function ListInboxItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInboxItem {
	if (json == null) return json;
	return {
		'canSendOffer': json['canSendOffer'],
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'platform': json['platform'],
		'accountSlot': json['accountSlot'],
		'status': json['status'],
		'source': json['source'] ?? undefined,
		'labels': json['labels'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'buyerUsername': json['buyerUsername'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'platformConversationId': json['platformConversationId'],
		'buyerPlatformId': json['buyerPlatformId'] ?? undefined,
		'buyerAvatarUrl': json['buyerAvatarUrl'] ?? undefined,
		'subject': json['subject'] ?? undefined,
		'isRead': json['isRead'],
		'isHidden': json['isHidden'],
		'hasOffer': json['hasOffer'],
		'offerAmount': json['offerAmount'] ?? undefined,
		'offerStatus': json['offerStatus'] ?? undefined,
		'platformConversationUrl': json['platformConversationUrl'] ?? undefined,
		'lastMessageAt': !exists(json, 'lastMessageAt') ? undefined : (json['lastMessageAt'] === null ? null : new Date(json['lastMessageAt'])),
		'supersededAt': !exists(json, 'supersededAt') ? undefined : (json['supersededAt'] === null ? null : new Date(json['supersededAt'])),
		'isStarred': json['isStarred'],
		'assigneeUserId': json['assigneeUserId'] ?? undefined,
		'snoozedUntil': !exists(json, 'snoozedUntil') ? undefined : (json['snoozedUntil'] === null ? null : new Date(json['snoozedUntil'])),
		'firstUnansweredAt': !exists(json, 'firstUnansweredAt') ? undefined : (json['firstUnansweredAt'] === null ? null : new Date(json['firstUnansweredAt'])),
	};
}
export function ListInboxItemToJSON(value?: ListInboxItem | null): any {
	if (value == null) return value;
	return {
		'canSendOffer': value.canSendOffer,
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'platform': value.platform,
		'accountSlot': value.accountSlot,
		'status': value.status,
		'source': value.source,
		'labels': value.labels,
		'inventoryItemId': value.inventoryItemId,
		'listingId': value.listingId,
		'platformListingId': value.platformListingId,
		'buyerUsername': value.buyerUsername,
		'orderId': value.orderId,
		'platformConversationId': value.platformConversationId,
		'buyerPlatformId': value.buyerPlatformId,
		'buyerAvatarUrl': value.buyerAvatarUrl,
		'subject': value.subject,
		'isRead': value.isRead,
		'isHidden': value.isHidden,
		'hasOffer': value.hasOffer,
		'offerAmount': value.offerAmount,
		'offerStatus': value.offerStatus,
		'platformConversationUrl': value.platformConversationUrl,
		'lastMessageAt': value.lastMessageAt === undefined ? undefined : (value.lastMessageAt === null ? null : value.lastMessageAt.toISOString()),
		'supersededAt': value.supersededAt === undefined ? undefined : (value.supersededAt === null ? null : value.supersededAt.toISOString()),
		'isStarred': value.isStarred,
		'assigneeUserId': value.assigneeUserId,
		'snoozedUntil': value.snoozedUntil === undefined ? undefined : (value.snoozedUntil === null ? null : value.snoozedUntil.toISOString()),
		'firstUnansweredAt': value.firstUnansweredAt === undefined ? undefined : (value.firstUnansweredAt === null ? null : value.firstUnansweredAt.toISOString()),
	};
}
