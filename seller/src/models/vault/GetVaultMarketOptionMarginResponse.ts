export interface GetVaultMarketOptionMarginResponse {
	venue: string;
	label: string;
	margin: any | null;
	last?: any | null;
}
export function GetVaultMarketOptionMarginResponseFromJSON(json: any): GetVaultMarketOptionMarginResponse {
	return GetVaultMarketOptionMarginResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionMarginResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionMarginResponse {
	if (json == null) return json;
	return {
		'venue': json['venue'],
		'label': json['label'],
		'margin': json['margin'],
		'last': json['last'] ?? undefined,
	};
}
export function GetVaultMarketOptionMarginResponseToJSON(value?: GetVaultMarketOptionMarginResponse | null): any {
	if (value == null) return value;
	return {
		'venue': value.venue,
		'label': value.label,
		'margin': value.margin,
		'last': value.last,
	};
}
