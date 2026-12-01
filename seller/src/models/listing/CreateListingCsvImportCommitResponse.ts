import { CreateListingCsvImportCommitResponseData, CreateListingCsvImportCommitResponseDataFromJSON, CreateListingCsvImportCommitResponseDataToJSON } from './CreateListingCsvImportCommitResponseData.ts';
export interface CreateListingCsvImportCommitResponse {
	data: CreateListingCsvImportCommitResponseData;
}
export function CreateListingCsvImportCommitResponseFromJSON(json: any): CreateListingCsvImportCommitResponse {
	return CreateListingCsvImportCommitResponseFromJSONTyped(json, false);
}
export function CreateListingCsvImportCommitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitResponse {
	if (json == null) return json;
	return {
		'data': CreateListingCsvImportCommitResponseDataFromJSON(json['data']),
	};
}
export function CreateListingCsvImportCommitResponseToJSON(value?: CreateListingCsvImportCommitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingCsvImportCommitResponseDataToJSON(value.data),
	};
}
