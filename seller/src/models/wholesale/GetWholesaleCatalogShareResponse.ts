import { GetWholesaleCatalogShareResponseData, GetWholesaleCatalogShareResponseDataFromJSON, GetWholesaleCatalogShareResponseDataToJSON } from './GetWholesaleCatalogShareResponseData.ts';
export interface GetWholesaleCatalogShareResponse {
	data: GetWholesaleCatalogShareResponseData;
}
export function GetWholesaleCatalogShareResponseFromJSON(json: any): GetWholesaleCatalogShareResponse {
	return GetWholesaleCatalogShareResponseFromJSONTyped(json, false);
}
export function GetWholesaleCatalogShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogShareResponse {
	if (json == null) return json;
	return {
		'data': GetWholesaleCatalogShareResponseDataFromJSON(json['data']),
	};
}
export function GetWholesaleCatalogShareResponseToJSON(value?: GetWholesaleCatalogShareResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWholesaleCatalogShareResponseDataToJSON(value.data),
	};
}
