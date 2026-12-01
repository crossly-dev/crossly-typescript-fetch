export interface GetWorldGameMineAssetsUsedResponseDataVersions {
	place: string;
	version: string;
}
export function GetWorldGameMineAssetsUsedResponseDataVersionsFromJSON(json: any): GetWorldGameMineAssetsUsedResponseDataVersions {
	return GetWorldGameMineAssetsUsedResponseDataVersionsFromJSONTyped(json, false);
}
export function GetWorldGameMineAssetsUsedResponseDataVersionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineAssetsUsedResponseDataVersions {
	if (json == null) return json;
	return {
		'place': json['place'],
		'version': json['version'],
	};
}
export function GetWorldGameMineAssetsUsedResponseDataVersionsToJSON(value?: GetWorldGameMineAssetsUsedResponseDataVersions | null): any {
	if (value == null) return value;
	return {
		'place': value.place,
		'version': value.version,
	};
}
