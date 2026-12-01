export interface GetWorldExperienceMemoryMapItem {
	key: string;
	version: number;
	expiresAt: string;
	sortKey?: number | null;
}
export function GetWorldExperienceMemoryMapItemFromJSON(json: any): GetWorldExperienceMemoryMapItem {
	return GetWorldExperienceMemoryMapItemFromJSONTyped(json, false);
}
export function GetWorldExperienceMemoryMapItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMemoryMapItem {
	if (json == null) return json;
	return {
		'key': json['key'],
		'version': json['version'],
		'expiresAt': json['expiresAt'],
		'sortKey': json['sortKey'] ?? undefined,
	};
}
export function GetWorldExperienceMemoryMapItemToJSON(value?: GetWorldExperienceMemoryMapItem | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'version': value.version,
		'expiresAt': value.expiresAt,
		'sortKey': value.sortKey,
	};
}
