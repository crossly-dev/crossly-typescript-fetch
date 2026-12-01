import { GetWholesaleCatalogLineSheetResponseDataCatalog, GetWholesaleCatalogLineSheetResponseDataCatalogFromJSON, GetWholesaleCatalogLineSheetResponseDataCatalogToJSON } from './GetWholesaleCatalogLineSheetResponseDataCatalog.ts';
import { GetWholesaleCatalogLineSheetResponseDataItems, GetWholesaleCatalogLineSheetResponseDataItemsFromJSON, GetWholesaleCatalogLineSheetResponseDataItemsToJSON } from './GetWholesaleCatalogLineSheetResponseDataItems.ts';
import { GetWholesaleCatalogLineSheetResponseDataSeller, GetWholesaleCatalogLineSheetResponseDataSellerFromJSON, GetWholesaleCatalogLineSheetResponseDataSellerToJSON } from './GetWholesaleCatalogLineSheetResponseDataSeller.ts';
export interface GetWholesaleCatalogLineSheetResponseData {
	catalog: GetWholesaleCatalogLineSheetResponseDataCatalog;
	seller: GetWholesaleCatalogLineSheetResponseDataSeller;
	items: Array<GetWholesaleCatalogLineSheetResponseDataItems>;
	generatedAt: string;
}
export function GetWholesaleCatalogLineSheetResponseDataFromJSON(json: any): GetWholesaleCatalogLineSheetResponseData {
	return GetWholesaleCatalogLineSheetResponseDataFromJSONTyped(json, false);
}
export function GetWholesaleCatalogLineSheetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponseData {
	if (json == null) return json;
	return {
		'catalog': GetWholesaleCatalogLineSheetResponseDataCatalogFromJSON(json['catalog']),
		'seller': GetWholesaleCatalogLineSheetResponseDataSellerFromJSON(json['seller']),
		'items': ((json['items'] as Array<any>).map(GetWholesaleCatalogLineSheetResponseDataItemsFromJSON)),
		'generatedAt': json['generatedAt'],
	};
}
export function GetWholesaleCatalogLineSheetResponseDataToJSON(value?: GetWholesaleCatalogLineSheetResponseData | null): any {
	if (value == null) return value;
	return {
		'catalog': GetWholesaleCatalogLineSheetResponseDataCatalogToJSON(value.catalog),
		'seller': GetWholesaleCatalogLineSheetResponseDataSellerToJSON(value.seller),
		'items': ((value.items as Array<any>).map(GetWholesaleCatalogLineSheetResponseDataItemsToJSON)),
		'generatedAt': value.generatedAt,
	};
}
