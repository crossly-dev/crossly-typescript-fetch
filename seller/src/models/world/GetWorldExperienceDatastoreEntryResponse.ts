import { GetWorldExperienceDatastoreEntryResponseData, GetWorldExperienceDatastoreEntryResponseDataFromJSON, GetWorldExperienceDatastoreEntryResponseDataToJSON } from './GetWorldExperienceDatastoreEntryResponseData.ts';
export interface GetWorldExperienceDatastoreEntryResponse {
	data: GetWorldExperienceDatastoreEntryResponseData;
}
export function GetWorldExperienceDatastoreEntryResponseFromJSON(json: any): GetWorldExperienceDatastoreEntryResponse {
	return GetWorldExperienceDatastoreEntryResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceDatastoreEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDatastoreEntryResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceDatastoreEntryResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceDatastoreEntryResponseToJSON(value?: GetWorldExperienceDatastoreEntryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceDatastoreEntryResponseDataToJSON(value.data),
	};
}
