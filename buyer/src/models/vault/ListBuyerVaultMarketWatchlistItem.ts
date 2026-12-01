import { ListBuyerVaultMarketWatchlistItemSparkline, ListBuyerVaultMarketWatchlistItemSparklineFromJSON, ListBuyerVaultMarketWatchlistItemSparklineToJSON } from './ListBuyerVaultMarketWatchlistItemSparkline.ts';
export interface ListBuyerVaultMarketWatchlistItem {
	addedAt: string;
	markQuality?: ListBuyerVaultMarketWatchlistItemMarkQualityEnum;
	markCents: number;
	day: string;
	change24hBps?: number | null;
	change7dBps?: number | null;
	sparkline: Array<ListBuyerVaultMarketWatchlistItemSparkline>;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	bookKey: string;
}
export enum ListBuyerVaultMarketWatchlistItemMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function ListBuyerVaultMarketWatchlistItemFromJSON(json: any): ListBuyerVaultMarketWatchlistItem {
	return ListBuyerVaultMarketWatchlistItemFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketWatchlistItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketWatchlistItem {
	if (json == null) return json;
	return {
		'addedAt': json['addedAt'],
		'markQuality': json['markQuality'] ?? undefined,
		'markCents': json['markCents'],
		'day': json['day'],
		'change24hBps': json['change24hBps'] ?? undefined,
		'change7dBps': json['change7dBps'] ?? undefined,
		'sparkline': ((json['sparkline'] as Array<any>).map(ListBuyerVaultMarketWatchlistItemSparklineFromJSON)),
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bookKey': json['bookKey'],
	};
}
export function ListBuyerVaultMarketWatchlistItemToJSON(value?: ListBuyerVaultMarketWatchlistItem | null): any {
	if (value == null) return value;
	return {
		'addedAt': value.addedAt,
		'markQuality': value.markQuality,
		'markCents': value.markCents,
		'day': value.day,
		'change24hBps': value.change24hBps,
		'change7dBps': value.change7dBps,
		'sparkline': ((value.sparkline as Array<any>).map(ListBuyerVaultMarketWatchlistItemSparklineToJSON)),
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'bookKey': value.bookKey,
	};
}
