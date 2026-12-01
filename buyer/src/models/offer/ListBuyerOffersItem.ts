import { ListBuyerOffersItemItems, ListBuyerOffersItemItemsFromJSON, ListBuyerOffersItemItemsToJSON } from './ListBuyerOffersItemItems.ts';
export interface ListBuyerOffersItem {
	id: string;
	platformListingId: string;
	sellerUserId: string;
	/** The offer amount for the whole set, in cents. */
	amountCents: number;
	status: string;
	expiresAt: string;
	createdAt: string;
	items: Array<ListBuyerOffersItemItems>;
	isBundle: boolean;
	/** Accepted, unpaid, unexpired and every item still live — pay for it now. */
	redeemable: boolean;
	expired: boolean;
	/** A seller counter waiting on YOU: accept, decline or counter back. */
	awaitingBuyer: boolean;
	platformListingIds?: Array<string> | null;
	/** Asking-price total when the offer was made, in cents. */
	listedTotalCents?: number | null;
	message?: string | null;
	parentOfferId?: string | null;
	/** null = you made it; seller_counter / buyer_counter / second_chance / seller_offer (to watchers) / live_auction otherwise. */
	origin?: string | null;
	decidedAt?: string | null;
	consumedAt?: string | null;
}
export function ListBuyerOffersItemFromJSON(json: any): ListBuyerOffersItem {
	return ListBuyerOffersItemFromJSONTyped(json, false);
}
export function ListBuyerOffersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerOffersItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platformListingId': json['platformListingId'],
		'sellerUserId': json['sellerUserId'],
		'amountCents': json['amountCents'],
		'status': json['status'],
		'expiresAt': json['expiresAt'],
		'createdAt': json['createdAt'],
		'items': ((json['items'] as Array<any>).map(ListBuyerOffersItemItemsFromJSON)),
		'isBundle': json['isBundle'],
		'redeemable': json['redeemable'],
		'expired': json['expired'],
		'awaitingBuyer': json['awaitingBuyer'],
		'platformListingIds': json['platformListingIds'] ?? undefined,
		'listedTotalCents': json['listedTotalCents'] ?? undefined,
		'message': json['message'] ?? undefined,
		'parentOfferId': json['parentOfferId'] ?? undefined,
		'origin': json['origin'] ?? undefined,
		'decidedAt': json['decidedAt'] ?? undefined,
		'consumedAt': json['consumedAt'] ?? undefined,
	};
}
export function ListBuyerOffersItemToJSON(value?: ListBuyerOffersItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platformListingId': value.platformListingId,
		'sellerUserId': value.sellerUserId,
		'amountCents': value.amountCents,
		'status': value.status,
		'expiresAt': value.expiresAt,
		'createdAt': value.createdAt,
		'items': ((value.items as Array<any>).map(ListBuyerOffersItemItemsToJSON)),
		'isBundle': value.isBundle,
		'redeemable': value.redeemable,
		'expired': value.expired,
		'awaitingBuyer': value.awaitingBuyer,
		'platformListingIds': value.platformListingIds,
		'listedTotalCents': value.listedTotalCents,
		'message': value.message,
		'parentOfferId': value.parentOfferId,
		'origin': value.origin,
		'decidedAt': value.decidedAt,
		'consumedAt': value.consumedAt,
	};
}
