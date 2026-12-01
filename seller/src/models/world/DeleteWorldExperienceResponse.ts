import { DeleteWorldExperienceResponseData, DeleteWorldExperienceResponseDataFromJSON, DeleteWorldExperienceResponseDataToJSON } from './DeleteWorldExperienceResponseData.ts';
export interface DeleteWorldExperienceResponse {
	data: DeleteWorldExperienceResponseData;
}
export function DeleteWorldExperienceResponseFromJSON(json: any): DeleteWorldExperienceResponse {
	return DeleteWorldExperienceResponseFromJSONTyped(json, false);
}
export function DeleteWorldExperienceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldExperienceResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldExperienceResponseToJSON(value?: DeleteWorldExperienceResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldExperienceResponseDataToJSON(value.data),
	};
}
