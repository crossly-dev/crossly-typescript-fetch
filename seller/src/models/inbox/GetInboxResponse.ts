import { exists } from '../../runtime.ts';
import { CreateInboxSendOfferResponseMessage, CreateInboxSendOfferResponseMessageFromJSON, CreateInboxSendOfferResponseMessageToJSON } from './CreateInboxSendOfferResponseMessage.ts';
export interface GetInboxResponse {
	messages: Array<CreateInboxSendOfferResponseMessage>;
	listingId?: string | null;
	itemTitle?: string | null;
	itemThumbnail?: string | null;
	itemUrl?: string | null;
	crosslyListingSlug?: string | null;
	itemPrice?: number | null;
	itemCurrency?: string | null;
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
export function GetInboxResponseFromJSON(json: any): GetInboxResponse {
	return GetInboxResponseFromJSONTyped(json, false);
}
export function GetInboxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxResponse {
	if (json == null) return json;
	return {
		'messages': ((json['messages'] as Array<any>).map(CreateInboxSendOfferResponseMessageFromJSON)),
		'listingId': json['listingId'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'itemThumbnail': json['itemThumbnail'] ?? undefined,
		'itemUrl': json['itemUrl'] ?? undefined,
		'crosslyListingSlug': json['crosslyListingSlug'] ?? undefined,
		'itemPrice': json['itemPrice'] ?? undefined,
		'itemCurrency': json['itemCurrency'] ?? undefined,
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
export function GetInboxResponseToJSON(value?: GetInboxResponse | null): any {
	if (value == null) return value;
	return {
		'messages': ((value.messages as Array<any>).map(CreateInboxSendOfferResponseMessageToJSON)),
		'listingId': value.listingId,
		'itemTitle': value.itemTitle,
		'itemThumbnail': value.itemThumbnail,
		'itemUrl': value.itemUrl,
		'crosslyListingSlug': value.crosslyListingSlug,
		'itemPrice': value.itemPrice,
		'itemCurrency': value.itemCurrency,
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
