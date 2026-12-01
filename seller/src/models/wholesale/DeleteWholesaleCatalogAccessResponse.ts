import { DeleteWholesaleCatalogAccessResponseData, DeleteWholesaleCatalogAccessResponseDataFromJSON, DeleteWholesaleCatalogAccessResponseDataToJSON } from './DeleteWholesaleCatalogAccessResponseData.ts';
export interface DeleteWholesaleCatalogAccessResponse {
	data: DeleteWholesaleCatalogAccessResponseData;
}
export function DeleteWholesaleCatalogAccessResponseFromJSON(json: any): DeleteWholesaleCatalogAccessResponse {
	return DeleteWholesaleCatalogAccessResponseFromJSONTyped(json, false);
}
export function DeleteWholesaleCatalogAccessResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWholesaleCatalogAccessResponse {
	if (json == null) return json;
	return {
		'data': DeleteWholesaleCatalogAccessResponseDataFromJSON(json['data']),
	};
}
export function DeleteWholesaleCatalogAccessResponseToJSON(value?: DeleteWholesaleCatalogAccessResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWholesaleCatalogAccessResponseDataToJSON(value.data),
	};
}
