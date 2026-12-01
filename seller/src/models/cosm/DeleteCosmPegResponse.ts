import { DeleteCosmPegResponseData, DeleteCosmPegResponseDataFromJSON, DeleteCosmPegResponseDataToJSON } from './DeleteCosmPegResponseData.ts';
export interface DeleteCosmPegResponse {
	data: DeleteCosmPegResponseData;
}
export function DeleteCosmPegResponseFromJSON(json: any): DeleteCosmPegResponse {
	return DeleteCosmPegResponseFromJSONTyped(json, false);
}
export function DeleteCosmPegResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmPegResponse {
	if (json == null) return json;
	return {
		'data': DeleteCosmPegResponseDataFromJSON(json['data']),
	};
}
export function DeleteCosmPegResponseToJSON(value?: DeleteCosmPegResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteCosmPegResponseDataToJSON(value.data),
	};
}
