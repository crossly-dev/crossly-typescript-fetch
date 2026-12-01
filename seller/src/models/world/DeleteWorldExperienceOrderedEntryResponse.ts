import { DeleteWorldExperienceOrderedEntryResponseData, DeleteWorldExperienceOrderedEntryResponseDataFromJSON, DeleteWorldExperienceOrderedEntryResponseDataToJSON } from './DeleteWorldExperienceOrderedEntryResponseData.ts';
export interface DeleteWorldExperienceOrderedEntryResponse {
	data: DeleteWorldExperienceOrderedEntryResponseData;
}
export function DeleteWorldExperienceOrderedEntryResponseFromJSON(json: any): DeleteWorldExperienceOrderedEntryResponse {
	return DeleteWorldExperienceOrderedEntryResponseFromJSONTyped(json, false);
}
export function DeleteWorldExperienceOrderedEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceOrderedEntryResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldExperienceOrderedEntryResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldExperienceOrderedEntryResponseToJSON(value?: DeleteWorldExperienceOrderedEntryResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldExperienceOrderedEntryResponseDataToJSON(value.data),
	};
}
