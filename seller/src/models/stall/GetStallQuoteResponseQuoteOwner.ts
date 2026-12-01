export interface GetStallQuoteResponseQuoteOwner {
	kind: GetStallQuoteResponseQuoteOwnerKindEnum;
	isCrossly: boolean;
}
export enum GetStallQuoteResponseQuoteOwnerKindEnum {
	Platform = 'platform',
	Plot = 'plot',
	Street = 'street'
}
export function GetStallQuoteResponseQuoteOwnerFromJSON(json: any): GetStallQuoteResponseQuoteOwner {
	return GetStallQuoteResponseQuoteOwnerFromJSONTyped(json, false);
}
export function GetStallQuoteResponseQuoteOwnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallQuoteResponseQuoteOwner {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'isCrossly': json['isCrossly'],
	};
}
export function GetStallQuoteResponseQuoteOwnerToJSON(value?: GetStallQuoteResponseQuoteOwner | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'isCrossly': value.isCrossly,
	};
}
