export interface ListVaultMarketEstimatesAccuracyItem {
	method: string;
	categorySlug: string;
	liquidityBucket: string;
	n: number;
	fsd?: number | null;
	bias?: number | null;
	shown: boolean;
	computedAt: string;
}
export function ListVaultMarketEstimatesAccuracyItemFromJSON(json: any): ListVaultMarketEstimatesAccuracyItem {
	return ListVaultMarketEstimatesAccuracyItemFromJSONTyped(json, false);
}
export function ListVaultMarketEstimatesAccuracyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketEstimatesAccuracyItem {
	if (json == null) return json;
	return {
		'method': json['method'],
		'categorySlug': json['categorySlug'],
		'liquidityBucket': json['liquidityBucket'],
		'n': json['n'],
		'fsd': json['fsd'] ?? undefined,
		'bias': json['bias'] ?? undefined,
		'shown': json['shown'],
		'computedAt': json['computedAt'],
	};
}
export function ListVaultMarketEstimatesAccuracyItemToJSON(value?: ListVaultMarketEstimatesAccuracyItem | null): any {
	if (value == null) return value;
	return {
		'method': value.method,
		'categorySlug': value.categorySlug,
		'liquidityBucket': value.liquidityBucket,
		'n': value.n,
		'fsd': value.fsd,
		'bias': value.bias,
		'shown': value.shown,
		'computedAt': value.computedAt,
	};
}
