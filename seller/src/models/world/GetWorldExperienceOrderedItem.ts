export interface GetWorldExperienceOrderedItem {
	key: string;
	value: number;
	rank?: number | null;
	updatedAt: string;
}
export function GetWorldExperienceOrderedItemFromJSON(json: any): GetWorldExperienceOrderedItem {
	return GetWorldExperienceOrderedItemFromJSONTyped(json, false);
}
export function GetWorldExperienceOrderedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceOrderedItem {
	if (json == null) return json;
	return {
		'key': json['key'],
		'value': json['value'],
		'rank': json['rank'] ?? undefined,
		'updatedAt': json['updatedAt'],
	};
}
export function GetWorldExperienceOrderedItemToJSON(value?: GetWorldExperienceOrderedItem | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'value': value.value,
		'rank': value.rank,
		'updatedAt': value.updatedAt,
	};
}
