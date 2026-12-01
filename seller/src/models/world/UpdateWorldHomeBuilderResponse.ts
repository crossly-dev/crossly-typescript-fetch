import { UpdateWorldHomeBuilderResponseData, UpdateWorldHomeBuilderResponseDataFromJSON, UpdateWorldHomeBuilderResponseDataToJSON } from './UpdateWorldHomeBuilderResponseData.ts';
export interface UpdateWorldHomeBuilderResponse {
	data: UpdateWorldHomeBuilderResponseData;
}
export function UpdateWorldHomeBuilderResponseFromJSON(json: any): UpdateWorldHomeBuilderResponse {
	return UpdateWorldHomeBuilderResponseFromJSONTyped(json, false);
}
export function UpdateWorldHomeBuilderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeBuilderResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldHomeBuilderResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldHomeBuilderResponseToJSON(value?: UpdateWorldHomeBuilderResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldHomeBuilderResponseDataToJSON(value.data),
	};
}
