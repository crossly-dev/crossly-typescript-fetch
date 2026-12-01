export interface GetVaultMarketOptionMarginResponseOneOf1Last {
	state: string;
	equityCents: number;
	requirementCents: number;
	callDeadline?: string | null;
	at: string;
}
export function GetVaultMarketOptionMarginResponseOneOf1LastFromJSON(json: any): GetVaultMarketOptionMarginResponseOneOf1Last {
	return GetVaultMarketOptionMarginResponseOneOf1LastFromJSONTyped(json, false);
}
export function GetVaultMarketOptionMarginResponseOneOf1LastFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionMarginResponseOneOf1Last {
	if (json == null) return json;
	return {
		'state': json['state'],
		'equityCents': json['equityCents'],
		'requirementCents': json['requirementCents'],
		'callDeadline': json['callDeadline'] ?? undefined,
		'at': json['at'],
	};
}
export function GetVaultMarketOptionMarginResponseOneOf1LastToJSON(value?: GetVaultMarketOptionMarginResponseOneOf1Last | null): any {
	if (value == null) return value;
	return {
		'state': value.state,
		'equityCents': value.equityCents,
		'requirementCents': value.requirementCents,
		'callDeadline': value.callDeadline,
		'at': value.at,
	};
}
