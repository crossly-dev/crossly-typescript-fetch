import { GetStockxCatalogResponseData, GetStockxCatalogResponseDataFromJSON, GetStockxCatalogResponseDataToJSON } from './GetStockxCatalogResponseData.ts';
export interface GetStockxCatalogResponse {
	data: Array<GetStockxCatalogResponseData>;
	hasNextPage: boolean;
}
export function GetStockxCatalogResponseFromJSON(json: any): GetStockxCatalogResponse {
	return GetStockxCatalogResponseFromJSONTyped(json, false);
}
export function GetStockxCatalogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStockxCatalogResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(GetStockxCatalogResponseDataFromJSON)),
		'hasNextPage': json['hasNextPage'],
	};
}
export function GetStockxCatalogResponseToJSON(value?: GetStockxCatalogResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(GetStockxCatalogResponseDataToJSON)),
		'hasNextPage': value.hasNextPage,
	};
}
