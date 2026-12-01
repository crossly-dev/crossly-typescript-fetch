export interface GetTypeResponse {
	types: Array<string>;
}
export function GetTypeResponseFromJSON(json: any): GetTypeResponse {
	return GetTypeResponseFromJSONTyped(json, false);
}
export function GetTypeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTypeResponse {
	if (json == null) return json;
	return {
		'types': json['types'],
	};
}
export function GetTypeResponseToJSON(value?: GetTypeResponse | null): any {
	if (value == null) return value;
	return {
		'types': value.types,
	};
}
