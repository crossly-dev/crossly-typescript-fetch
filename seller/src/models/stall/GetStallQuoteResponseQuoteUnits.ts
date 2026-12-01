export interface GetStallQuoteResponseQuoteUnits {
	key: string;
	startsAt: string;
	endsAt: string;
	cents: number;
}
export function GetStallQuoteResponseQuoteUnitsFromJSON(json: any): GetStallQuoteResponseQuoteUnits {
	return GetStallQuoteResponseQuoteUnitsFromJSONTyped(json, false);
}
export function GetStallQuoteResponseQuoteUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallQuoteResponseQuoteUnits {
	if (json == null) return json;
	return {
		'key': json['key'],
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
		'cents': json['cents'],
	};
}
export function GetStallQuoteResponseQuoteUnitsToJSON(value?: GetStallQuoteResponseQuoteUnits | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'cents': value.cents,
	};
}
