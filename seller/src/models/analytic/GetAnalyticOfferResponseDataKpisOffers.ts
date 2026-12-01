import { GetAnalyticOfferResponseDataKpisOffersDelta, GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON, GetAnalyticOfferResponseDataKpisOffersDeltaToJSON } from './GetAnalyticOfferResponseDataKpisOffersDelta.ts';
export interface GetAnalyticOfferResponseDataKpisOffers {
	value?: number | null;
	n?: number | null;
	delta: GetAnalyticOfferResponseDataKpisOffersDelta;
}
export function GetAnalyticOfferResponseDataKpisOffersFromJSON(json: any): GetAnalyticOfferResponseDataKpisOffers {
	return GetAnalyticOfferResponseDataKpisOffersFromJSONTyped(json, false);
}
export function GetAnalyticOfferResponseDataKpisOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataKpisOffers {
	if (json == null) return json;
	return {
		'value': json['value'] ?? undefined,
		'n': json['n'] ?? undefined,
		'delta': GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json['delta']),
	};
}
export function GetAnalyticOfferResponseDataKpisOffersToJSON(value?: GetAnalyticOfferResponseDataKpisOffers | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'n': value.n,
		'delta': GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value.delta),
	};
}
