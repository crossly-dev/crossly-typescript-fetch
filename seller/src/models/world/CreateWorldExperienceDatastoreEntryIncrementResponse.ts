import { CreateWorldExperienceDatastoreEntryIncrementResponseData, CreateWorldExperienceDatastoreEntryIncrementResponseDataFromJSON, CreateWorldExperienceDatastoreEntryIncrementResponseDataToJSON } from './CreateWorldExperienceDatastoreEntryIncrementResponseData.ts';
export interface CreateWorldExperienceDatastoreEntryIncrementResponse {
	data: CreateWorldExperienceDatastoreEntryIncrementResponseData;
}
export function CreateWorldExperienceDatastoreEntryIncrementResponseFromJSON(json: any): CreateWorldExperienceDatastoreEntryIncrementResponse {
	return CreateWorldExperienceDatastoreEntryIncrementResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceDatastoreEntryIncrementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceDatastoreEntryIncrementResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceDatastoreEntryIncrementResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceDatastoreEntryIncrementResponseToJSON(value?: CreateWorldExperienceDatastoreEntryIncrementResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceDatastoreEntryIncrementResponseDataToJSON(value.data),
	};
}
