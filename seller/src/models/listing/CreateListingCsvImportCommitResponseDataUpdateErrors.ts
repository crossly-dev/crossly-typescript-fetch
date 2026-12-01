export interface CreateListingCsvImportCommitResponseDataUpdateErrors {
	id: string;
	status: CreateListingCsvImportCommitResponseDataUpdateErrorsStatusEnum;
	error?: string | null;
}
export enum CreateListingCsvImportCommitResponseDataUpdateErrorsStatusEnum {
	Error = 'error',
	NotFound = 'not_found'
}
export function CreateListingCsvImportCommitResponseDataUpdateErrorsFromJSON(json: any): CreateListingCsvImportCommitResponseDataUpdateErrors {
	return CreateListingCsvImportCommitResponseDataUpdateErrorsFromJSONTyped(json, false);
}
export function CreateListingCsvImportCommitResponseDataUpdateErrorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitResponseDataUpdateErrors {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateListingCsvImportCommitResponseDataUpdateErrorsToJSON(value?: CreateListingCsvImportCommitResponseDataUpdateErrors | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'error': value.error,
	};
}
