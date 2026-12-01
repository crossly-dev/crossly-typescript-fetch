export interface GetHomeResponsePinCase {
	pin: string;
	colour: string;
	rarityPct: number;
}
export function GetHomeResponsePinCaseFromJSON(json: any): GetHomeResponsePinCase {
	return GetHomeResponsePinCaseFromJSONTyped(json, false);
}
export function GetHomeResponsePinCaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponsePinCase {
	if (json == null) return json;
	return {
		'pin': json['pin'],
		'colour': json['colour'],
		'rarityPct': json['rarityPct'],
	};
}
export function GetHomeResponsePinCaseToJSON(value?: GetHomeResponsePinCase | null): any {
	if (value == null) return value;
	return {
		'pin': value.pin,
		'colour': value.colour,
		'rarityPct': value.rarityPct,
	};
}
