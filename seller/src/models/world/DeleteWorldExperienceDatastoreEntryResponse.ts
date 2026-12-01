import { DeleteWorldExperienceDatastoreEntryResponseData, DeleteWorldExperienceDatastoreEntryResponseDataFromJSON, DeleteWorldExperienceDatastoreEntryResponseDataToJSON } from './DeleteWorldExperienceDatastoreEntryResponseData.ts';
export interface DeleteWorldExperienceDatastoreEntryResponse {
	data: DeleteWorldExperienceDatastoreEntryResponseData;
}
export function DeleteWorldExperienceDatastoreEntryResponseFromJSON(json: any): DeleteWorldExperienceDatastoreEntryResponse {
	return DeleteWorldExperienceDatastoreEntryResponseFromJSONTyped(json, false);
}
export function DeleteWorldExperienceDatastoreEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceDatastoreEntryResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldExperienceDatastoreEntryResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldExperienceDatastoreEntryResponseToJSON(value?: DeleteWorldExperienceDatastoreEntryResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldExperienceDatastoreEntryResponseDataToJSON(value.data),
	};
}
