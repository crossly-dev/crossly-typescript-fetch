import { UpdateConnectionOwnAppResponseData, UpdateConnectionOwnAppResponseDataFromJSON, UpdateConnectionOwnAppResponseDataToJSON } from './UpdateConnectionOwnAppResponseData.ts';
export interface UpdateConnectionOwnAppResponse {
	data: UpdateConnectionOwnAppResponseData;
}
export function UpdateConnectionOwnAppResponseFromJSON(json: any): UpdateConnectionOwnAppResponse {
	return UpdateConnectionOwnAppResponseFromJSONTyped(json, false);
}
export function UpdateConnectionOwnAppResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionOwnAppResponse {
	if (json == null) return json;
	return {
		'data': UpdateConnectionOwnAppResponseDataFromJSON(json['data']),
	};
}
export function UpdateConnectionOwnAppResponseToJSON(value?: UpdateConnectionOwnAppResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateConnectionOwnAppResponseDataToJSON(value.data),
	};
}
