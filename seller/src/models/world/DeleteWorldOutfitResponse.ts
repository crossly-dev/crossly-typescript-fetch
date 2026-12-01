import { DeleteWorldOutfitResponseData, DeleteWorldOutfitResponseDataFromJSON, DeleteWorldOutfitResponseDataToJSON } from './DeleteWorldOutfitResponseData.ts';
export interface DeleteWorldOutfitResponse {
	data: DeleteWorldOutfitResponseData;
}
export function DeleteWorldOutfitResponseFromJSON(json: any): DeleteWorldOutfitResponse {
	return DeleteWorldOutfitResponseFromJSONTyped(json, false);
}
export function DeleteWorldOutfitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldOutfitResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldOutfitResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldOutfitResponseToJSON(value?: DeleteWorldOutfitResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldOutfitResponseDataToJSON(value.data),
	};
}
