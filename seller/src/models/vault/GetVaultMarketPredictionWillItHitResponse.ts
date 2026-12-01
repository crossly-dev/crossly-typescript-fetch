import { GetVaultMarketPredictionVenueResponse, GetVaultMarketPredictionVenueResponseFromJSON, GetVaultMarketPredictionVenueResponseToJSON } from './GetVaultMarketPredictionVenueResponse.ts';
import { GetVaultMarketPredictionWillItHitResponseExpiries, GetVaultMarketPredictionWillItHitResponseExpiriesFromJSON, GetVaultMarketPredictionWillItHitResponseExpiriesToJSON } from './GetVaultMarketPredictionWillItHitResponseExpiries.ts';
export interface GetVaultMarketPredictionWillItHitResponse {
	eligible: boolean;
	expiries: Array<GetVaultMarketPredictionWillItHitResponseExpiries>;
	venue: GetVaultMarketPredictionVenueResponse;
	riskLine: string;
}
export function GetVaultMarketPredictionWillItHitResponseFromJSON(json: any): GetVaultMarketPredictionWillItHitResponse {
	return GetVaultMarketPredictionWillItHitResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionWillItHitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionWillItHitResponse {
	if (json == null) return json;
	return {
		'eligible': json['eligible'],
		'expiries': ((json['expiries'] as Array<any>).map(GetVaultMarketPredictionWillItHitResponseExpiriesFromJSON)),
		'venue': GetVaultMarketPredictionVenueResponseFromJSON(json['venue']),
		'riskLine': json['riskLine'],
	};
}
export function GetVaultMarketPredictionWillItHitResponseToJSON(value?: GetVaultMarketPredictionWillItHitResponse | null): any {
	if (value == null) return value;
	return {
		'eligible': value.eligible,
		'expiries': ((value.expiries as Array<any>).map(GetVaultMarketPredictionWillItHitResponseExpiriesToJSON)),
		'venue': GetVaultMarketPredictionVenueResponseToJSON(value.venue),
		'riskLine': value.riskLine,
	};
}
