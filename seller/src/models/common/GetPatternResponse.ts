export interface GetPatternResponse {
	patterns: Array<string>;
}
export function GetPatternResponseFromJSON(json: any): GetPatternResponse {
	return GetPatternResponseFromJSONTyped(json, false);
}
export function GetPatternResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPatternResponse {
	if (json == null) return json;
	return {
		'patterns': json['patterns'],
	};
}
export function GetPatternResponseToJSON(value?: GetPatternResponse | null): any {
	if (value == null) return value;
	return {
		'patterns': value.patterns,
	};
}
