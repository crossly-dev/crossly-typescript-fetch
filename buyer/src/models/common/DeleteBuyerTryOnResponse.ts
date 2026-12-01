import { DeleteBuyerTryOnResponseData, DeleteBuyerTryOnResponseDataFromJSON, DeleteBuyerTryOnResponseDataToJSON } from './DeleteBuyerTryOnResponseData.ts';
export interface DeleteBuyerTryOnResponse {
	data: DeleteBuyerTryOnResponseData;
}
export function DeleteBuyerTryOnResponseFromJSON(json: any): DeleteBuyerTryOnResponse {
	return DeleteBuyerTryOnResponseFromJSONTyped(json, false);
}
export function DeleteBuyerTryOnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerTryOnResponse {
	if (json == null) return json;
	return {
		'data': DeleteBuyerTryOnResponseDataFromJSON(json['data']),
	};
}
export function DeleteBuyerTryOnResponseToJSON(value?: DeleteBuyerTryOnResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteBuyerTryOnResponseDataToJSON(value.data),
	};
}
