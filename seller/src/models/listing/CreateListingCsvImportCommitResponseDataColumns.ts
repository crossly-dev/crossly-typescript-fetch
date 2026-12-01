export interface CreateListingCsvImportCommitResponseDataColumns {
	header: string;
	/** The column it is read as (null = not read). */
	key?: string | null;
	_import?: CreateListingCsvImportCommitResponseDataColumnsImportEnum;
}
export enum CreateListingCsvImportCommitResponseDataColumnsImportEnum {
	Key = 'key',
	ReadOnly = 'read_only',
	Write = 'write',
	Create = 'create'
}
export function CreateListingCsvImportCommitResponseDataColumnsFromJSON(json: any): CreateListingCsvImportCommitResponseDataColumns {
	return CreateListingCsvImportCommitResponseDataColumnsFromJSONTyped(json, false);
}
export function CreateListingCsvImportCommitResponseDataColumnsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitResponseDataColumns {
	if (json == null) return json;
	return {
		'header': json['header'],
		'key': json['key'] ?? undefined,
		'_import': json['import'] ?? undefined,
	};
}
export function CreateListingCsvImportCommitResponseDataColumnsToJSON(value?: CreateListingCsvImportCommitResponseDataColumns | null): any {
	if (value == null) return value;
	return {
		'header': value.header,
		'key': value.key,
		'import': value._import,
	};
}
