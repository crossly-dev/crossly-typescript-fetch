import { GetOfferResponseOffers, GetOfferResponseOffersFromJSON, GetOfferResponseOffersToJSON } from './GetOfferResponseOffers.ts';
export interface GetOfferResponse {
	offers: Array<GetOfferResponseOffers>;
}
export function GetOfferResponseFromJSON(json: any): GetOfferResponse {
	return GetOfferResponseFromJSONTyped(json, false);
}
export function GetOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOfferResponse {
	if (json == null) return json;
	return {
		'offers': ((json['offers'] as Array<any>).map(GetOfferResponseOffersFromJSON)),
	};
}
export function GetOfferResponseToJSON(value?: GetOfferResponse | null): any {
	if (value == null) return value;
	return {
		'offers': ((value.offers as Array<any>).map(GetOfferResponseOffersToJSON)),
	};
}
