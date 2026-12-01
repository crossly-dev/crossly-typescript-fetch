export interface GetSizeSystemResponse {
	sizeSystems: Array<string>;
}
export function GetSizeSystemResponseFromJSON(json: any): GetSizeSystemResponse {
	return GetSizeSystemResponseFromJSONTyped(json, false);
}
export function GetSizeSystemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSizeSystemResponse {
	if (json == null) return json;
	return {
		'sizeSystems': json['sizeSystems'],
	};
}
export function GetSizeSystemResponseToJSON(value?: GetSizeSystemResponse | null): any {
	if (value == null) return value;
	return {
		'sizeSystems': value.sizeSystems,
	};
}
