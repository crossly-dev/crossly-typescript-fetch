import { GetVaultMarketOptionAnalyticResponseHistoricalVolSeries, GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON, GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON } from './GetVaultMarketOptionAnalyticResponseHistoricalVolSeries.ts';
export interface GetVaultMarketWidgetIndexResponse {
	slug: string;
	name: string;
	description?: string | null;
	kind: GetVaultMarketWidgetIndexResponseKindEnum;
	weighting: GetVaultMarketWidgetIndexResponseWeightingEnum;
	baseValue: number;
	inceptionDay?: string | null;
	level?: number | null;
	changeBps?: number | null;
	sinceInceptionBps?: number | null;
	points: Array<GetVaultMarketOptionAnalyticResponseHistoricalVolSeries>;
	quality: GetVaultMarketWidgetIndexResponseQualityEnum;
	n: number;
	members: number;
	asOf?: string | null;
	insufficient: boolean;
	href: string;
}
export enum GetVaultMarketWidgetIndexResponseKindEnum {
	Custom = 'custom',
	Brand = 'brand',
	Category = 'category',
	Segment = 'segment',
	Curated = 'curated',
	Composite = 'composite'
}/**
*/
export enum GetVaultMarketWidgetIndexResponseWeightingEnum {
	Mark = 'mark',
	Equal = 'equal',
	VaultCap = 'vault_cap',
	Turnover = 'turnover'
}/**
*/
export enum GetVaultMarketWidgetIndexResponseQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketWidgetIndexResponseFromJSON(json: any): GetVaultMarketWidgetIndexResponse {
	return GetVaultMarketWidgetIndexResponseFromJSONTyped(json, false);
}
export function GetVaultMarketWidgetIndexResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetIndexResponse {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'kind': json['kind'],
		'weighting': json['weighting'],
		'baseValue': json['baseValue'],
		'inceptionDay': json['inceptionDay'] ?? undefined,
		'level': json['level'] ?? undefined,
		'changeBps': json['changeBps'] ?? undefined,
		'sinceInceptionBps': json['sinceInceptionBps'] ?? undefined,
		'points': ((json['points'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON)),
		'quality': json['quality'],
		'n': json['n'],
		'members': json['members'],
		'asOf': json['asOf'] ?? undefined,
		'insufficient': json['insufficient'],
		'href': json['href'],
	};
}
export function GetVaultMarketWidgetIndexResponseToJSON(value?: GetVaultMarketWidgetIndexResponse | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'name': value.name,
		'description': value.description,
		'kind': value.kind,
		'weighting': value.weighting,
		'baseValue': value.baseValue,
		'inceptionDay': value.inceptionDay,
		'level': value.level,
		'changeBps': value.changeBps,
		'sinceInceptionBps': value.sinceInceptionBps,
		'points': ((value.points as Array<any>).map(GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON)),
		'quality': value.quality,
		'n': value.n,
		'members': value.members,
		'asOf': value.asOf,
		'insufficient': value.insufficient,
		'href': value.href,
	};
}
