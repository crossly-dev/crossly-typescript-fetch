import { DeleteWorldBlockResponseData, DeleteWorldBlockResponseDataFromJSON, DeleteWorldBlockResponseDataToJSON } from './DeleteWorldBlockResponseData.ts';
export interface DeleteWorldBlockResponse {
	data: DeleteWorldBlockResponseData;
}
export function DeleteWorldBlockResponseFromJSON(json: any): DeleteWorldBlockResponse {
	return DeleteWorldBlockResponseFromJSONTyped(json, false);
}
export function DeleteWorldBlockResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldBlockResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldBlockResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldBlockResponseToJSON(value?: DeleteWorldBlockResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldBlockResponseDataToJSON(value.data),
	};
}
