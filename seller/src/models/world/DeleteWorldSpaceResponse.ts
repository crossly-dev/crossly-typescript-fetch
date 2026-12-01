import { DeleteWorldSpaceResponseData, DeleteWorldSpaceResponseDataFromJSON, DeleteWorldSpaceResponseDataToJSON } from './DeleteWorldSpaceResponseData.ts';
export interface DeleteWorldSpaceResponse {
	data: DeleteWorldSpaceResponseData;
}
export function DeleteWorldSpaceResponseFromJSON(json: any): DeleteWorldSpaceResponse {
	return DeleteWorldSpaceResponseFromJSONTyped(json, false);
}
export function DeleteWorldSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldSpaceResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldSpaceResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldSpaceResponseToJSON(value?: DeleteWorldSpaceResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldSpaceResponseDataToJSON(value.data),
	};
}
