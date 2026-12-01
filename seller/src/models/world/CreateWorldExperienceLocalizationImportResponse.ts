import { CreateWorldExperienceLocalizationImportResponseData, CreateWorldExperienceLocalizationImportResponseDataFromJSON, CreateWorldExperienceLocalizationImportResponseDataToJSON } from './CreateWorldExperienceLocalizationImportResponseData.ts';
export interface CreateWorldExperienceLocalizationImportResponse {
	data: CreateWorldExperienceLocalizationImportResponseData;
}
export function CreateWorldExperienceLocalizationImportResponseFromJSON(json: any): CreateWorldExperienceLocalizationImportResponse {
	return CreateWorldExperienceLocalizationImportResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceLocalizationImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceLocalizationImportResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceLocalizationImportResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceLocalizationImportResponseToJSON(value?: CreateWorldExperienceLocalizationImportResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceLocalizationImportResponseDataToJSON(value.data),
	};
}
