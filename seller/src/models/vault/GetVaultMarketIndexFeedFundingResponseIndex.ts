export interface GetVaultMarketIndexFeedFundingResponseIndex {
	slug: string;
	name: string;
	kind: GetVaultMarketIndexFeedFundingResponseIndexKindEnum;
	weighting: GetVaultMarketIndexFeedFundingResponseIndexWeightingEnum;
	baseValue: number;
	inceptionDay?: string | null;
}
export enum GetVaultMarketIndexFeedFundingResponseIndexKindEnum {
	Custom = 'custom',
	Brand = 'brand',
	Category = 'category',
	Segment = 'segment',
	Curated = 'curated',
	Composite = 'composite'
}/**
*/
export enum GetVaultMarketIndexFeedFundingResponseIndexWeightingEnum {
	Mark = 'mark',
	Equal = 'equal',
	VaultCap = 'vault_cap',
	Turnover = 'turnover'
}
export function GetVaultMarketIndexFeedFundingResponseIndexFromJSON(json: any): GetVaultMarketIndexFeedFundingResponseIndex {
	return GetVaultMarketIndexFeedFundingResponseIndexFromJSONTyped(json, false);
}
export function GetVaultMarketIndexFeedFundingResponseIndexFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedFundingResponseIndex {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'name': json['name'],
		'kind': json['kind'],
		'weighting': json['weighting'],
		'baseValue': json['baseValue'],
		'inceptionDay': json['inceptionDay'] ?? undefined,
	};
}
export function GetVaultMarketIndexFeedFundingResponseIndexToJSON(value?: GetVaultMarketIndexFeedFundingResponseIndex | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'name': value.name,
		'kind': value.kind,
		'weighting': value.weighting,
		'baseValue': value.baseValue,
		'inceptionDay': value.inceptionDay,
	};
}
