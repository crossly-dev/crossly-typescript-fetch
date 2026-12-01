export interface ListWorldExperienceDatastoresItem {
	store: string;
	keys: number;
	bytes: number;
	updatedAt?: string | null;
}
export function ListWorldExperienceDatastoresItemFromJSON(json: any): ListWorldExperienceDatastoresItem {
	return ListWorldExperienceDatastoresItemFromJSONTyped(json, false);
}
export function ListWorldExperienceDatastoresItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDatastoresItem {
	if (json == null) return json;
	return {
		'store': json['store'],
		'keys': json['keys'],
		'bytes': json['bytes'],
		'updatedAt': json['updatedAt'] ?? undefined,
	};
}
export function ListWorldExperienceDatastoresItemToJSON(value?: ListWorldExperienceDatastoresItem | null): any {
	if (value == null) return value;
	return {
		'store': value.store,
		'keys': value.keys,
		'bytes': value.bytes,
		'updatedAt': value.updatedAt,
	};
}
