export interface ListWorldExperienceDatastoreEntryVersionsItem {
	version: number;
	sizeBytes: number;
	deleted: boolean;
	author: string;
	current: boolean;
	createdAt: string;
}
export function ListWorldExperienceDatastoreEntryVersionsItemFromJSON(json: any): ListWorldExperienceDatastoreEntryVersionsItem {
	return ListWorldExperienceDatastoreEntryVersionsItemFromJSONTyped(json, false);
}
export function ListWorldExperienceDatastoreEntryVersionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDatastoreEntryVersionsItem {
	if (json == null) return json;
	return {
		'version': json['version'],
		'sizeBytes': json['sizeBytes'],
		'deleted': json['deleted'],
		'author': json['author'],
		'current': json['current'],
		'createdAt': json['createdAt'],
	};
}
export function ListWorldExperienceDatastoreEntryVersionsItemToJSON(value?: ListWorldExperienceDatastoreEntryVersionsItem | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'sizeBytes': value.sizeBytes,
		'deleted': value.deleted,
		'author': value.author,
		'current': value.current,
		'createdAt': value.createdAt,
	};
}
