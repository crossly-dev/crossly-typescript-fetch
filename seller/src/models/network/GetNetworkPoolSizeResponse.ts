export interface GetNetworkPoolSizeResponse {
	size: number;
}
export function GetNetworkPoolSizeResponseFromJSON(json: any): GetNetworkPoolSizeResponse {
	return GetNetworkPoolSizeResponseFromJSONTyped(json, false);
}
export function GetNetworkPoolSizeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetNetworkPoolSizeResponse {
	if (json == null) return json;
	return {
		'size': json['size'],
	};
}
export function GetNetworkPoolSizeResponseToJSON(value?: GetNetworkPoolSizeResponse | null): any {
	if (value == null) return value;
	return {
		'size': value.size,
	};
}
