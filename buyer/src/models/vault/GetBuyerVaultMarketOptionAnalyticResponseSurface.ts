import { GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows, GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON, GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsToJSON } from './GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponseSurface {
	moneyness: Array<number>;
	rows: Array<GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows>;
}
export function GetBuyerVaultMarketOptionAnalyticResponseSurfaceFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseSurface {
	return GetBuyerVaultMarketOptionAnalyticResponseSurfaceFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseSurfaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseSurface {
	if (json == null) return json;
	return {
		'moneyness': json['moneyness'],
		'rows': ((json['rows'] as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON)),
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseSurfaceToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseSurface | null): any {
	if (value == null) return value;
	return {
		'moneyness': value.moneyness,
		'rows': ((value.rows as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsToJSON)),
	};
}
