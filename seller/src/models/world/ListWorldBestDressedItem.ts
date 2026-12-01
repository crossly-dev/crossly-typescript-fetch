export interface ListWorldBestDressedItem {
	name: string;
	profile?: string | null;
	loves: number;
}
export function ListWorldBestDressedItemFromJSON(json: any): ListWorldBestDressedItem {
	return ListWorldBestDressedItemFromJSONTyped(json, false);
}
export function ListWorldBestDressedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldBestDressedItem {
	if (json == null) return json;
	return {
		'name': json['name'],
		'profile': json['profile'] ?? undefined,
		'loves': json['loves'],
	};
}
export function ListWorldBestDressedItemToJSON(value?: ListWorldBestDressedItem | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'profile': value.profile,
		'loves': value.loves,
	};
}
