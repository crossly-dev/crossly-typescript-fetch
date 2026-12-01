export interface ListDiscountGiftCardsItem {
	id: string;
	source: ListDiscountGiftCardsItemSourceEnum;
	status: ListDiscountGiftCardsItemStatusEnum;
	amountCents: number;
	currency: string;
	maskedCode: string;
	purchaserEmail?: string | null;
	recipientEmail?: string | null;
	recipientName?: string | null;
	deliverAt: string;
	deliveredAt?: string | null;
	redeemedAt?: string | null;
	expiresAt?: string | null;
	createdAt: string;
}
export enum ListDiscountGiftCardsItemSourceEnum {
	Manual = 'manual',
	Purchase = 'purchase',
	Giveaway = 'giveaway'
}/**
*/
export enum ListDiscountGiftCardsItemStatusEnum {
	Active = 'active',
	Expired = 'expired',
	Void = 'void',
	PendingPayment = 'pending_payment',
	Redeemed = 'redeemed',
	PaymentFailed = 'payment_failed'
}
export function ListDiscountGiftCardsItemFromJSON(json: any): ListDiscountGiftCardsItem {
	return ListDiscountGiftCardsItemFromJSONTyped(json, false);
}
export function ListDiscountGiftCardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountGiftCardsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'source': json['source'],
		'status': json['status'],
		'amountCents': json['amountCents'],
		'currency': json['currency'],
		'maskedCode': json['maskedCode'],
		'purchaserEmail': json['purchaserEmail'] ?? undefined,
		'recipientEmail': json['recipientEmail'] ?? undefined,
		'recipientName': json['recipientName'] ?? undefined,
		'deliverAt': json['deliverAt'],
		'deliveredAt': json['deliveredAt'] ?? undefined,
		'redeemedAt': json['redeemedAt'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListDiscountGiftCardsItemToJSON(value?: ListDiscountGiftCardsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'source': value.source,
		'status': value.status,
		'amountCents': value.amountCents,
		'currency': value.currency,
		'maskedCode': value.maskedCode,
		'purchaserEmail': value.purchaserEmail,
		'recipientEmail': value.recipientEmail,
		'recipientName': value.recipientName,
		'deliverAt': value.deliverAt,
		'deliveredAt': value.deliveredAt,
		'redeemedAt': value.redeemedAt,
		'expiresAt': value.expiresAt,
		'createdAt': value.createdAt,
	};
}
