import { UpdateWorldExperienceDatastoreEntryResponseData, UpdateWorldExperienceDatastoreEntryResponseDataFromJSON, UpdateWorldExperienceDatastoreEntryResponseDataToJSON } from './UpdateWorldExperienceDatastoreEntryResponseData.ts';
export interface UpdateWorldExperienceDatastoreEntryResponse {
	data: UpdateWorldExperienceDatastoreEntryResponseData;
}
export function UpdateWorldExperienceDatastoreEntryResponseFromJSON(json: any): UpdateWorldExperienceDatastoreEntryResponse {
	return UpdateWorldExperienceDatastoreEntryResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperienceDatastoreEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceDatastoreEntryResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldExperienceDatastoreEntryResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldExperienceDatastoreEntryResponseToJSON(value?: UpdateWorldExperienceDatastoreEntryResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldExperienceDatastoreEntryResponseDataToJSON(value.data),
	};
}
