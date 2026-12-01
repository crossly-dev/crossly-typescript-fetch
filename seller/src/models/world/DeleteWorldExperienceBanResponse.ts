import { DeleteWorldExperienceBanResponseData, DeleteWorldExperienceBanResponseDataFromJSON, DeleteWorldExperienceBanResponseDataToJSON } from './DeleteWorldExperienceBanResponseData.ts';
export interface DeleteWorldExperienceBanResponse {
	data: DeleteWorldExperienceBanResponseData;
}
export function DeleteWorldExperienceBanResponseFromJSON(json: any): DeleteWorldExperienceBanResponse {
	return DeleteWorldExperienceBanResponseFromJSONTyped(json, false);
}
export function DeleteWorldExperienceBanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceBanResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldExperienceBanResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldExperienceBanResponseToJSON(value?: DeleteWorldExperienceBanResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldExperienceBanResponseDataToJSON(value.data),
	};
}
