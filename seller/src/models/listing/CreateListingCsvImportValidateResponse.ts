import { CreateListingCsvImportValidateResponseData, CreateListingCsvImportValidateResponseDataFromJSON, CreateListingCsvImportValidateResponseDataToJSON } from './CreateListingCsvImportValidateResponseData.ts';
export interface CreateListingCsvImportValidateResponse {
	data: CreateListingCsvImportValidateResponseData;
}
export function CreateListingCsvImportValidateResponseFromJSON(json: any): CreateListingCsvImportValidateResponse {
	return CreateListingCsvImportValidateResponseFromJSONTyped(json, false);
}
export function CreateListingCsvImportValidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportValidateResponse {
	if (json == null) return json;
	return {
		'data': CreateListingCsvImportValidateResponseDataFromJSON(json['data']),
	};
}
export function CreateListingCsvImportValidateResponseToJSON(value?: CreateListingCsvImportValidateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingCsvImportValidateResponseDataToJSON(value.data),
	};
}
