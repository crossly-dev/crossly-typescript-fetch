import { UpdateWholesaleCatalogItemResponseData, UpdateWholesaleCatalogItemResponseDataFromJSON, UpdateWholesaleCatalogItemResponseDataToJSON } from './UpdateWholesaleCatalogItemResponseData.ts';
export interface UpdateWholesaleCatalogItemResponse {
	data: UpdateWholesaleCatalogItemResponseData;
}
export function UpdateWholesaleCatalogItemResponseFromJSON(json: any): UpdateWholesaleCatalogItemResponse {
	return UpdateWholesaleCatalogItemResponseFromJSONTyped(json, false);
}
export function UpdateWholesaleCatalogItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemResponse {
	if (json == null) return json;
	return {
		'data': UpdateWholesaleCatalogItemResponseDataFromJSON(json['data']),
	};
}
export function UpdateWholesaleCatalogItemResponseToJSON(value?: UpdateWholesaleCatalogItemResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWholesaleCatalogItemResponseDataToJSON(value.data),
	};
}
