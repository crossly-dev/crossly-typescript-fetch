export interface CreateListingCsvImportCommitResponseDataRows {
	line: number;
	action: CreateListingCsvImportCommitResponseDataRowsActionEnum;
	id?: string | null;
	title?: string | null;
}
export enum CreateListingCsvImportCommitResponseDataRowsActionEnum {
	Update = 'update',
	Unchanged = 'unchanged',
	Create = 'create'
}
export function CreateListingCsvImportCommitResponseDataRowsFromJSON(json: any): CreateListingCsvImportCommitResponseDataRows {
	return CreateListingCsvImportCommitResponseDataRowsFromJSONTyped(json, false);
}
export function CreateListingCsvImportCommitResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitResponseDataRows {
	if (json == null) return json;
	return {
		'line': json['line'],
		'action': json['action'],
		'id': json['id'] ?? undefined,
		'title': json['title'] ?? undefined,
	};
}
export function CreateListingCsvImportCommitResponseDataRowsToJSON(value?: CreateListingCsvImportCommitResponseDataRows | null): any {
	if (value == null) return value;
	return {
		'line': value.line,
		'action': value.action,
		'id': value.id,
		'title': value.title,
	};
}
