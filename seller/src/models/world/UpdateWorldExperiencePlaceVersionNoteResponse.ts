import { UpdateWorldExperiencePlaceVersionNoteResponseData, UpdateWorldExperiencePlaceVersionNoteResponseDataFromJSON, UpdateWorldExperiencePlaceVersionNoteResponseDataToJSON } from './UpdateWorldExperiencePlaceVersionNoteResponseData.ts';
export interface UpdateWorldExperiencePlaceVersionNoteResponse {
	data: UpdateWorldExperiencePlaceVersionNoteResponseData;
}
export function UpdateWorldExperiencePlaceVersionNoteResponseFromJSON(json: any): UpdateWorldExperiencePlaceVersionNoteResponse {
	return UpdateWorldExperiencePlaceVersionNoteResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePlaceVersionNoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceVersionNoteResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldExperiencePlaceVersionNoteResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldExperiencePlaceVersionNoteResponseToJSON(value?: UpdateWorldExperiencePlaceVersionNoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldExperiencePlaceVersionNoteResponseDataToJSON(value.data),
	};
}
