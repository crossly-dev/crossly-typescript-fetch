export interface ListBuyerGiftSentItem {
	id: string;
	recipientName: string;
	recipientEmail: string;
	status: string;
	teaserSentAt?: string | null;
	revealedAt?: string | null;
	openedAt?: string | null;
	thanksMessage?: string | null;
	createdAt: string;
	url: string;
}
export function ListBuyerGiftSentItemFromJSON(json: any): ListBuyerGiftSentItem {
	return ListBuyerGiftSentItemFromJSONTyped(json, false);
}
export function ListBuyerGiftSentItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftSentItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'recipientName': json['recipientName'],
		'recipientEmail': json['recipientEmail'],
		'status': json['status'],
		'teaserSentAt': json['teaserSentAt'] ?? undefined,
		'revealedAt': json['revealedAt'] ?? undefined,
		'openedAt': json['openedAt'] ?? undefined,
		'thanksMessage': json['thanksMessage'] ?? undefined,
		'createdAt': json['createdAt'],
		'url': json['url'],
	};
}
export function ListBuyerGiftSentItemToJSON(value?: ListBuyerGiftSentItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'recipientName': value.recipientName,
		'recipientEmail': value.recipientEmail,
		'status': value.status,
		'teaserSentAt': value.teaserSentAt,
		'revealedAt': value.revealedAt,
		'openedAt': value.openedAt,
		'thanksMessage': value.thanksMessage,
		'createdAt': value.createdAt,
		'url': value.url,
	};
}
