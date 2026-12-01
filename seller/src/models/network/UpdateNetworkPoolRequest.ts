export interface UpdateNetworkPoolRequest {
	shareEnabled?: boolean;
	followEnabled?: boolean;
	likeEnabled?: boolean;
	platforms?: Array<string>;
}
export function UpdateNetworkPoolRequestFromJSON(json: any): UpdateNetworkPoolRequest {
	return UpdateNetworkPoolRequestFromJSONTyped(json, false);
}
export function UpdateNetworkPoolRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateNetworkPoolRequest {
	if (json == null) return json;
	return {
		'shareEnabled': json['shareEnabled'] ?? undefined,
		'followEnabled': json['followEnabled'] ?? undefined,
		'likeEnabled': json['likeEnabled'] ?? undefined,
		'platforms': json['platforms'] ?? undefined,
	};
}
export function UpdateNetworkPoolRequestToJSON(value?: UpdateNetworkPoolRequest | null): any {
	if (value == null) return value;
	return {
		'shareEnabled': value.shareEnabled,
		'followEnabled': value.followEnabled,
		'likeEnabled': value.likeEnabled,
		'platforms': value.platforms,
	};
}
