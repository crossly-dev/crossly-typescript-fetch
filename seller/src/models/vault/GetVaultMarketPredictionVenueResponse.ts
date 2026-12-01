import { GetVaultMarketPredictionVenueResponseMissing, GetVaultMarketPredictionVenueResponseMissingFromJSON, GetVaultMarketPredictionVenueResponseMissingToJSON } from './GetVaultMarketPredictionVenueResponseMissing.ts';
export interface GetVaultMarketPredictionVenueResponse {
	mode: GetVaultMarketPredictionVenueResponseModeEnum;
	live: boolean;
	venueName: string;
	bookRunBy: string;
	moneyAt: string;
	missing: GetVaultMarketPredictionVenueResponseMissing;
	termsVersion?: string | null;
	practice: boolean;
}
export enum GetVaultMarketPredictionVenueResponseModeEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}
export function GetVaultMarketPredictionVenueResponseFromJSON(json: any): GetVaultMarketPredictionVenueResponse {
	return GetVaultMarketPredictionVenueResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionVenueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionVenueResponse {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'live': json['live'],
		'venueName': json['venueName'],
		'bookRunBy': json['bookRunBy'],
		'moneyAt': json['moneyAt'],
		'missing': GetVaultMarketPredictionVenueResponseMissingFromJSON(json['missing']),
		'termsVersion': json['termsVersion'] ?? undefined,
		'practice': json['practice'],
	};
}
export function GetVaultMarketPredictionVenueResponseToJSON(value?: GetVaultMarketPredictionVenueResponse | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'live': value.live,
		'venueName': value.venueName,
		'bookRunBy': value.bookRunBy,
		'moneyAt': value.moneyAt,
		'missing': GetVaultMarketPredictionVenueResponseMissingToJSON(value.missing),
		'termsVersion': value.termsVersion,
		'practice': value.practice,
	};
}
