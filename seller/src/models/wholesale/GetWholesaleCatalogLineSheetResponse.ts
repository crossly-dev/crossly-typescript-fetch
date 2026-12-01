import { GetWholesaleCatalogLineSheetResponseData, GetWholesaleCatalogLineSheetResponseDataFromJSON, GetWholesaleCatalogLineSheetResponseDataToJSON } from './GetWholesaleCatalogLineSheetResponseData.ts';
export interface GetWholesaleCatalogLineSheetResponse {
	data: GetWholesaleCatalogLineSheetResponseData;
}
export function GetWholesaleCatalogLineSheetResponseFromJSON(json: any): GetWholesaleCatalogLineSheetResponse {
	return GetWholesaleCatalogLineSheetResponseFromJSONTyped(json, false);
}
export function GetWholesaleCatalogLineSheetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponse {
	if (json == null) return json;
	return {
		'data': GetWholesaleCatalogLineSheetResponseDataFromJSON(json['data']),
	};
}
export function GetWholesaleCatalogLineSheetResponseToJSON(value?: GetWholesaleCatalogLineSheetResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWholesaleCatalogLineSheetResponseDataToJSON(value.data),
	};
}
