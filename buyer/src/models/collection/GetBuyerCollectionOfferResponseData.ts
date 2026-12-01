import { exists } from '../../runtime.ts';
import { GetBuyerCollectionOfferResponseDataOffer, GetBuyerCollectionOfferResponseDataOfferFromJSON, GetBuyerCollectionOfferResponseDataOfferToJSON } from './GetBuyerCollectionOfferResponseDataOffer.ts';
import { GetBuyerCollectionOfferResponseDataPending, GetBuyerCollectionOfferResponseDataPendingFromJSON, GetBuyerCollectionOfferResponseDataPendingToJSON } from './GetBuyerCollectionOfferResponseDataPending.ts';
export interface GetBuyerCollectionOfferResponseData {
	portfolioId: string;
	title?: string | null;
	lastSaleCents?: number | null;
	topBidCents?: number | null;
	skuId?: string | null;
	offer?: GetBuyerCollectionOfferResponseDataOffer | null;
	pending?: GetBuyerCollectionOfferResponseDataPending | null;
}
export function GetBuyerCollectionOfferResponseDataFromJSON(json: any): GetBuyerCollectionOfferResponseData {
	return GetBuyerCollectionOfferResponseDataFromJSONTyped(json, false);
}
export function GetBuyerCollectionOfferResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionOfferResponseData {
	if (json == null) return json;
	return {
		'portfolioId': json['portfolioId'],
		'title': json['title'] ?? undefined,
		'lastSaleCents': json['lastSaleCents'] ?? undefined,
		'topBidCents': json['topBidCents'] ?? undefined,
		'skuId': json['skuId'] ?? undefined,
		'offer': !exists(json, 'offer') ? undefined : GetBuyerCollectionOfferResponseDataOfferFromJSON(json['offer']),
		'pending': !exists(json, 'pending') ? undefined : GetBuyerCollectionOfferResponseDataPendingFromJSON(json['pending']),
	};
}
export function GetBuyerCollectionOfferResponseDataToJSON(value?: GetBuyerCollectionOfferResponseData | null): any {
	if (value == null) return value;
	return {
		'portfolioId': value.portfolioId,
		'title': value.title,
		'lastSaleCents': value.lastSaleCents,
		'topBidCents': value.topBidCents,
		'skuId': value.skuId,
		'offer': GetBuyerCollectionOfferResponseDataOfferToJSON(value.offer),
		'pending': GetBuyerCollectionOfferResponseDataPendingToJSON(value.pending),
	};
}
