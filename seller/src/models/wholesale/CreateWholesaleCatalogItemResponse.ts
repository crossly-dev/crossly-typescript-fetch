import { CreateWholesaleCatalogItemResponseData, CreateWholesaleCatalogItemResponseDataFromJSON, CreateWholesaleCatalogItemResponseDataToJSON } from './CreateWholesaleCatalogItemResponseData.ts';
export interface CreateWholesaleCatalogItemResponse {
	data: CreateWholesaleCatalogItemResponseData;
}
export function CreateWholesaleCatalogItemResponseFromJSON(json: any): CreateWholesaleCatalogItemResponse {
	return CreateWholesaleCatalogItemResponseFromJSONTyped(json, false);
}
export function CreateWholesaleCatalogItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogItemResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleCatalogItemResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleCatalogItemResponseToJSON(value?: CreateWholesaleCatalogItemResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleCatalogItemResponseDataToJSON(value.data),
	};
}
