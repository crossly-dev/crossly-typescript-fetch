export interface CreateListingCsvImportCommitRequest {
	/** The CSV text, header row included. */
	csv: string;
	/** Header → column key ("" skips the column). Headers left out are matched automatically. */
	mapping?: { [key: string]: string; };
}
export function CreateListingCsvImportCommitRequestFromJSON(json: any): CreateListingCsvImportCommitRequest {
	return CreateListingCsvImportCommitRequestFromJSONTyped(json, false);
}
export function CreateListingCsvImportCommitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitRequest {
	if (json == null) return json;
	return {
		'csv': json['csv'],
		'mapping': json['mapping'] ?? undefined,
	};
}
export function CreateListingCsvImportCommitRequestToJSON(value?: CreateListingCsvImportCommitRequest | null): any {
	if (value == null) return value;
	return {
		'csv': value.csv,
		'mapping': value.mapping,
	};
}
