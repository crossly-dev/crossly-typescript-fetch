import { DeleteCosmHandleResponseData, DeleteCosmHandleResponseDataFromJSON, DeleteCosmHandleResponseDataToJSON } from './DeleteCosmHandleResponseData.ts';
export interface DeleteCosmHandleResponse {
	data: DeleteCosmHandleResponseData;
}
export function DeleteCosmHandleResponseFromJSON(json: any): DeleteCosmHandleResponse {
	return DeleteCosmHandleResponseFromJSONTyped(json, false);
}
export function DeleteCosmHandleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmHandleResponse {
	if (json == null) return json;
	return {
		'data': DeleteCosmHandleResponseDataFromJSON(json['data']),
	};
}
export function DeleteCosmHandleResponseToJSON(value?: DeleteCosmHandleResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteCosmHandleResponseDataToJSON(value.data),
	};
}
