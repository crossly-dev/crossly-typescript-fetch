import { CreateWholesaleCatalogResponseData, CreateWholesaleCatalogResponseDataFromJSON, CreateWholesaleCatalogResponseDataToJSON } from './CreateWholesaleCatalogResponseData.ts';
export interface CreateWholesaleCatalogResponse {
	data: CreateWholesaleCatalogResponseData;
}
export function CreateWholesaleCatalogResponseFromJSON(json: any): CreateWholesaleCatalogResponse {
	return CreateWholesaleCatalogResponseFromJSONTyped(json, false);
}
export function CreateWholesaleCatalogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleCatalogResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleCatalogResponseToJSON(value?: CreateWholesaleCatalogResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleCatalogResponseDataToJSON(value.data),
	};
}
