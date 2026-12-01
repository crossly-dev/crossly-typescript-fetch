export interface GetStyleResponse {
	styles: Array<string>;
}
export function GetStyleResponseFromJSON(json: any): GetStyleResponse {
	return GetStyleResponseFromJSONTyped(json, false);
}
export function GetStyleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStyleResponse {
	if (json == null) return json;
	return {
		'styles': json['styles'],
	};
}
export function GetStyleResponseToJSON(value?: GetStyleResponse | null): any {
	if (value == null) return value;
	return {
		'styles': value.styles,
	};
}
