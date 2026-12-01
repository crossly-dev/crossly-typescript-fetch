import { exists } from '../../runtime.ts';
import { GetMarketScrapQuoteResponseDataOffer, GetMarketScrapQuoteResponseDataOfferFromJSON, GetMarketScrapQuoteResponseDataOfferToJSON } from './GetMarketScrapQuoteResponseDataOffer.ts';
export interface GetMarketScrapQuoteResponseData {
	metal: GetMarketScrapQuoteResponseDataMetalEnum;
	finenessPpm: number;
	grossWeightMg: number;
	fineTroyOz: number;
	spotCentsPerOz: number;
	spotStale: boolean;
	meltCents: number;
	offer?: GetMarketScrapQuoteResponseDataOffer | null;
}
export enum GetMarketScrapQuoteResponseDataMetalEnum {
	Gold = 'gold',
	Silver = 'silver',
	Platinum = 'platinum',
	Palladium = 'palladium'
}
export function GetMarketScrapQuoteResponseDataFromJSON(json: any): GetMarketScrapQuoteResponseData {
	return GetMarketScrapQuoteResponseDataFromJSONTyped(json, false);
}
export function GetMarketScrapQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketScrapQuoteResponseData {
	if (json == null) return json;
	return {
		'metal': json['metal'],
		'finenessPpm': json['finenessPpm'],
		'grossWeightMg': json['grossWeightMg'],
		'fineTroyOz': json['fineTroyOz'],
		'spotCentsPerOz': json['spotCentsPerOz'],
		'spotStale': json['spotStale'],
		'meltCents': json['meltCents'],
		'offer': !exists(json, 'offer') ? undefined : GetMarketScrapQuoteResponseDataOfferFromJSON(json['offer']),
	};
}
export function GetMarketScrapQuoteResponseDataToJSON(value?: GetMarketScrapQuoteResponseData | null): any {
	if (value == null) return value;
	return {
		'metal': value.metal,
		'finenessPpm': value.finenessPpm,
		'grossWeightMg': value.grossWeightMg,
		'fineTroyOz': value.fineTroyOz,
		'spotCentsPerOz': value.spotCentsPerOz,
		'spotStale': value.spotStale,
		'meltCents': value.meltCents,
		'offer': GetMarketScrapQuoteResponseDataOfferToJSON(value.offer),
	};
}
