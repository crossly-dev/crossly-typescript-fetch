export interface UpdateFundingAutorepayRequest {
	pct: number;
}
export function UpdateFundingAutorepayRequestFromJSON(json: any): UpdateFundingAutorepayRequest {
	return UpdateFundingAutorepayRequestFromJSONTyped(json, false);
}
export function UpdateFundingAutorepayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingAutorepayRequest {
	if (json == null) return json;
	return {
		'pct': json['pct'],
	};
}
export function UpdateFundingAutorepayRequestToJSON(value?: UpdateFundingAutorepayRequest | null): any {
	if (value == null) return value;
	return {
		'pct': value.pct,
	};
}
