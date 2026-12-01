import { CreateWholesaleCatalogAccessResendResponseData, CreateWholesaleCatalogAccessResendResponseDataFromJSON, CreateWholesaleCatalogAccessResendResponseDataToJSON } from './CreateWholesaleCatalogAccessResendResponseData.ts';
export interface CreateWholesaleCatalogAccessResendResponse {
	data: CreateWholesaleCatalogAccessResendResponseData;
}
export function CreateWholesaleCatalogAccessResendResponseFromJSON(json: any): CreateWholesaleCatalogAccessResendResponse {
	return CreateWholesaleCatalogAccessResendResponseFromJSONTyped(json, false);
}
export function CreateWholesaleCatalogAccessResendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogAccessResendResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleCatalogAccessResendResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleCatalogAccessResendResponseToJSON(value?: CreateWholesaleCatalogAccessResendResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleCatalogAccessResendResponseDataToJSON(value.data),
	};
}
