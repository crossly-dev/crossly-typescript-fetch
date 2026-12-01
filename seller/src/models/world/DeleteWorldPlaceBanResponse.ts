import { DeleteWorldPlaceBanResponseData, DeleteWorldPlaceBanResponseDataFromJSON, DeleteWorldPlaceBanResponseDataToJSON } from './DeleteWorldPlaceBanResponseData.ts';
export interface DeleteWorldPlaceBanResponse {
	data: DeleteWorldPlaceBanResponseData;
}
export function DeleteWorldPlaceBanResponseFromJSON(json: any): DeleteWorldPlaceBanResponse {
	return DeleteWorldPlaceBanResponseFromJSONTyped(json, false);
}
export function DeleteWorldPlaceBanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPlaceBanResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldPlaceBanResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldPlaceBanResponseToJSON(value?: DeleteWorldPlaceBanResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldPlaceBanResponseDataToJSON(value.data),
	};
}
