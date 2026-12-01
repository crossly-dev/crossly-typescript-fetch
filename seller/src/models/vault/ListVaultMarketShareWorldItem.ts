export interface ListVaultMarketShareWorldItem {
	seriesId: string;
	code: string;
	title?: string | null;
	imageUrl?: string | null;
	shares: number;
	totalShares: number;
	bps: number;
	caption: string;
	href: string;
	arPath?: string | null;
}
export function ListVaultMarketShareWorldItemFromJSON(json: any): ListVaultMarketShareWorldItem {
	return ListVaultMarketShareWorldItemFromJSONTyped(json, false);
}
export function ListVaultMarketShareWorldItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareWorldItem {
	if (json == null) return json;
	return {
		'seriesId': json['seriesId'],
		'code': json['code'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'shares': json['shares'],
		'totalShares': json['totalShares'],
		'bps': json['bps'],
		'caption': json['caption'],
		'href': json['href'],
		'arPath': json['arPath'] ?? undefined,
	};
}
export function ListVaultMarketShareWorldItemToJSON(value?: ListVaultMarketShareWorldItem | null): any {
	if (value == null) return value;
	return {
		'seriesId': value.seriesId,
		'code': value.code,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'shares': value.shares,
		'totalShares': value.totalShares,
		'bps': value.bps,
		'caption': value.caption,
		'href': value.href,
		'arPath': value.arPath,
	};
}
