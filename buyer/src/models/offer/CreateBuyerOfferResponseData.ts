import { CreateBuyerOfferResponseDataOffer, CreateBuyerOfferResponseDataOfferFromJSON, CreateBuyerOfferResponseDataOfferToJSON } from './CreateBuyerOfferResponseDataOffer.ts';
export interface CreateBuyerOfferResponseData {
	ok: boolean;
	offer: CreateBuyerOfferResponseDataOffer;
}
export function CreateBuyerOfferResponseDataFromJSON(json: any): CreateBuyerOfferResponseData {
	return CreateBuyerOfferResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerOfferResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'offer': CreateBuyerOfferResponseDataOfferFromJSON(json['offer']),
	};
}
export function CreateBuyerOfferResponseDataToJSON(value?: CreateBuyerOfferResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'offer': CreateBuyerOfferResponseDataOfferToJSON(value.offer),
	};
}
