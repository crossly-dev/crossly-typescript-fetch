export interface ListBuyerGiftCardsItem {
	id: string;
	amountCents: number;
	recipientEmail: string;
	recipientName?: string | null;
	message?: string | null;
	status: string;
	deliverAt: string;
	deliveredAt?: string | null;
	expiresAt: string;
	redeemed: boolean;
	createdAt: string;
	/** Masked unless the purchaser sent it to their own address. */
	code: string;
}
export function ListBuyerGiftCardsItemFromJSON(json: any): ListBuyerGiftCardsItem {
	return ListBuyerGiftCardsItemFromJSONTyped(json, false);
}
export function ListBuyerGiftCardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftCardsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'amountCents': json['amountCents'],
		'recipientEmail': json['recipientEmail'],
		'recipientName': json['recipientName'] ?? undefined,
		'message': json['message'] ?? undefined,
		'status': json['status'],
		'deliverAt': json['deliverAt'],
		'deliveredAt': json['deliveredAt'] ?? undefined,
		'expiresAt': json['expiresAt'],
		'redeemed': json['redeemed'],
		'createdAt': json['createdAt'],
		'code': json['code'],
	};
}
export function ListBuyerGiftCardsItemToJSON(value?: ListBuyerGiftCardsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'amountCents': value.amountCents,
		'recipientEmail': value.recipientEmail,
		'recipientName': value.recipientName,
		'message': value.message,
		'status': value.status,
		'deliverAt': value.deliverAt,
		'deliveredAt': value.deliveredAt,
		'expiresAt': value.expiresAt,
		'redeemed': value.redeemed,
		'createdAt': value.createdAt,
		'code': value.code,
	};
}
