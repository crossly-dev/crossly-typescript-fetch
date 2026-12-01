export interface CreateStoreSettingImportRequestDocumentStore {
	name?: string;
}
export function CreateStoreSettingImportRequestDocumentStoreFromJSON(json: any): CreateStoreSettingImportRequestDocumentStore {
	return CreateStoreSettingImportRequestDocumentStoreFromJSONTyped(json, false);
}
export function CreateStoreSettingImportRequestDocumentStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreSettingImportRequestDocumentStore {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
	};
}
export function CreateStoreSettingImportRequestDocumentStoreToJSON(value?: CreateStoreSettingImportRequestDocumentStore | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
