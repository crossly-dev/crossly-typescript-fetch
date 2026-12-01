import { DeleteConnectionOwnAppResponseData, DeleteConnectionOwnAppResponseDataFromJSON, DeleteConnectionOwnAppResponseDataToJSON } from './DeleteConnectionOwnAppResponseData.ts';
export interface DeleteConnectionOwnAppResponse {
	data: DeleteConnectionOwnAppResponseData;
}
export function DeleteConnectionOwnAppResponseFromJSON(json: any): DeleteConnectionOwnAppResponse {
	return DeleteConnectionOwnAppResponseFromJSONTyped(json, false);
}
export function DeleteConnectionOwnAppResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteConnectionOwnAppResponse {
	if (json == null) return json;
	return {
		'data': DeleteConnectionOwnAppResponseDataFromJSON(json['data']),
	};
}
export function DeleteConnectionOwnAppResponseToJSON(value?: DeleteConnectionOwnAppResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteConnectionOwnAppResponseDataToJSON(value.data),
	};
}
