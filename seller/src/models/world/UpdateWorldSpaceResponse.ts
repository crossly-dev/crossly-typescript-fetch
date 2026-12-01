import { UpdateWorldSpaceResponseData, UpdateWorldSpaceResponseDataFromJSON, UpdateWorldSpaceResponseDataToJSON } from './UpdateWorldSpaceResponseData.ts';
export interface UpdateWorldSpaceResponse {
	data: UpdateWorldSpaceResponseData;
}
export function UpdateWorldSpaceResponseFromJSON(json: any): UpdateWorldSpaceResponse {
	return UpdateWorldSpaceResponseFromJSONTyped(json, false);
}
export function UpdateWorldSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldSpaceResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldSpaceResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldSpaceResponseToJSON(value?: UpdateWorldSpaceResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldSpaceResponseDataToJSON(value.data),
	};
}
