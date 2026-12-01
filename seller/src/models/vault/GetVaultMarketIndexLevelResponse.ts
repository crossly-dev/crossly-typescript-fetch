import { GetVaultMarketIndexResponseHistory, GetVaultMarketIndexResponseHistoryFromJSON, GetVaultMarketIndexResponseHistoryToJSON } from './GetVaultMarketIndexResponseHistory.ts';
export interface GetVaultMarketIndexLevelResponse {
	slug: string;
	name: string;
	baseValue: number;
	inceptionDay?: string | null;
	levels: Array<GetVaultMarketIndexResponseHistory>;
}
export function GetVaultMarketIndexLevelResponseFromJSON(json: any): GetVaultMarketIndexLevelResponse {
	return GetVaultMarketIndexLevelResponseFromJSONTyped(json, false);
}
export function GetVaultMarketIndexLevelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexLevelResponse {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'name': json['name'],
		'baseValue': json['baseValue'],
		'inceptionDay': json['inceptionDay'] ?? undefined,
		'levels': ((json['levels'] as Array<any>).map(GetVaultMarketIndexResponseHistoryFromJSON)),
	};
}
export function GetVaultMarketIndexLevelResponseToJSON(value?: GetVaultMarketIndexLevelResponse | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'name': value.name,
		'baseValue': value.baseValue,
		'inceptionDay': value.inceptionDay,
		'levels': ((value.levels as Array<any>).map(GetVaultMarketIndexResponseHistoryToJSON)),
	};
}
