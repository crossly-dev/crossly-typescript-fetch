export interface ListWorldExperiencePlaytestersItem {
	userId: string;
	handle?: string | null;
	displayName?: string | null;
	addedAt: string;
}
export function ListWorldExperiencePlaytestersItemFromJSON(json: any): ListWorldExperiencePlaytestersItem {
	return ListWorldExperiencePlaytestersItemFromJSONTyped(json, false);
}
export function ListWorldExperiencePlaytestersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlaytestersItem {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'handle': json['handle'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
		'addedAt': json['addedAt'],
	};
}
export function ListWorldExperiencePlaytestersItemToJSON(value?: ListWorldExperiencePlaytestersItem | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'handle': value.handle,
		'displayName': value.displayName,
		'addedAt': value.addedAt,
	};
}
