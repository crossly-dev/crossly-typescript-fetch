import { GetVaultMarketOptionAnalyticResponseSurfaceRows, GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON, GetVaultMarketOptionAnalyticResponseSurfaceRowsToJSON } from './GetVaultMarketOptionAnalyticResponseSurfaceRows.ts';
export interface GetVaultMarketOptionAnalyticResponseSurface {
	moneyness: Array<number>;
	rows: Array<GetVaultMarketOptionAnalyticResponseSurfaceRows>;
}
export function GetVaultMarketOptionAnalyticResponseSurfaceFromJSON(json: any): GetVaultMarketOptionAnalyticResponseSurface {
	return GetVaultMarketOptionAnalyticResponseSurfaceFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseSurfaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseSurface {
	if (json == null) return json;
	return {
		'moneyness': json['moneyness'],
		'rows': ((json['rows'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON)),
	};
}
export function GetVaultMarketOptionAnalyticResponseSurfaceToJSON(value?: GetVaultMarketOptionAnalyticResponseSurface | null): any {
	if (value == null) return value;
	return {
		'moneyness': value.moneyness,
		'rows': ((value.rows as Array<any>).map(GetVaultMarketOptionAnalyticResponseSurfaceRowsToJSON)),
	};
}
