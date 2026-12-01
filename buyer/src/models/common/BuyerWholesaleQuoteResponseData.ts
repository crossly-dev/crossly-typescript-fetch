import { BuyerWholesaleQuoteResponseDataItems, BuyerWholesaleQuoteResponseDataItemsFromJSON, BuyerWholesaleQuoteResponseDataItemsToJSON } from './BuyerWholesaleQuoteResponseDataItems.ts';
export interface BuyerWholesaleQuoteResponseData {
	id: string;
	status: BuyerWholesaleQuoteResponseDataStatusEnum;
	buyerUserId: string;
	buyerName?: string | null;
	sellerUserId: string;
	sellerName?: string | null;
	storefrontId?: string | null;
	catalogId?: string | null;
	buyerNote?: string | null;
	sellerNote?: string | null;
	declineReason?: string | null;
	poReference?: string | null;
	answeredAt?: string | null;
	expiresAt?: string | null;
	acceptedAt?: string | null;
	createdAt: string;
	/** Sum of quoted price × quantity over quoted items; null before an answer. */
	quotedTotalCents?: number | null;
	items: Array<BuyerWholesaleQuoteResponseDataItems>;
}
export enum BuyerWholesaleQuoteResponseDataStatusEnum {
	Expired = 'expired',
	Accepted = 'accepted',
	Declined = 'declined',
	Requested = 'requested',
	Withdrawn = 'withdrawn',
	Answered = 'answered'
}
export function BuyerWholesaleQuoteResponseDataFromJSON(json: any): BuyerWholesaleQuoteResponseData {
	return BuyerWholesaleQuoteResponseDataFromJSONTyped(json, false);
}
export function BuyerWholesaleQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleQuoteResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'buyerUserId': json['buyerUserId'],
		'buyerName': json['buyerName'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'sellerName': json['sellerName'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'catalogId': json['catalogId'] ?? undefined,
		'buyerNote': json['buyerNote'] ?? undefined,
		'sellerNote': json['sellerNote'] ?? undefined,
		'declineReason': json['declineReason'] ?? undefined,
		'poReference': json['poReference'] ?? undefined,
		'answeredAt': json['answeredAt'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'acceptedAt': json['acceptedAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'quotedTotalCents': json['quotedTotalCents'] ?? undefined,
		'items': ((json['items'] as Array<any>).map(BuyerWholesaleQuoteResponseDataItemsFromJSON)),
	};
}
export function BuyerWholesaleQuoteResponseDataToJSON(value?: BuyerWholesaleQuoteResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'buyerUserId': value.buyerUserId,
		'buyerName': value.buyerName,
		'sellerUserId': value.sellerUserId,
		'sellerName': value.sellerName,
		'storefrontId': value.storefrontId,
		'catalogId': value.catalogId,
		'buyerNote': value.buyerNote,
		'sellerNote': value.sellerNote,
		'declineReason': value.declineReason,
		'poReference': value.poReference,
		'answeredAt': value.answeredAt,
		'expiresAt': value.expiresAt,
		'acceptedAt': value.acceptedAt,
		'createdAt': value.createdAt,
		'quotedTotalCents': value.quotedTotalCents,
		'items': ((value.items as Array<any>).map(BuyerWholesaleQuoteResponseDataItemsToJSON)),
	};
}
