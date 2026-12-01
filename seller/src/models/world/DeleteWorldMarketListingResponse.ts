import { DeleteWorldMarketListingResponseData, DeleteWorldMarketListingResponseDataFromJSON, DeleteWorldMarketListingResponseDataToJSON } from './DeleteWorldMarketListingResponseData.ts';
export interface DeleteWorldMarketListingResponse {
	data: DeleteWorldMarketListingResponseData;
}
export function DeleteWorldMarketListingResponseFromJSON(json: any): DeleteWorldMarketListingResponse {
	return DeleteWorldMarketListingResponseFromJSONTyped(json, false);
}
export function DeleteWorldMarketListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldMarketListingResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldMarketListingResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldMarketListingResponseToJSON(value?: DeleteWorldMarketListingResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldMarketListingResponseDataToJSON(value.data),
	};
}
