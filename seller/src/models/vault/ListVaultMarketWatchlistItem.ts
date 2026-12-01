import { GetVaultMarketWidgetMarkResponsePoints, GetVaultMarketWidgetMarkResponsePointsFromJSON, GetVaultMarketWidgetMarkResponsePointsToJSON } from './GetVaultMarketWidgetMarkResponsePoints.ts';
export interface ListVaultMarketWatchlistItem {
	addedAt: string;
	markQuality?: ListVaultMarketWatchlistItemMarkQualityEnum;
	markCents: number;
	day: string;
	change24hBps?: number | null;
	change7dBps?: number | null;
	sparkline: Array<GetVaultMarketWidgetMarkResponsePoints>;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	bookKey: string;
}
export enum ListVaultMarketWatchlistItemMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function ListVaultMarketWatchlistItemFromJSON(json: any): ListVaultMarketWatchlistItem {
	return ListVaultMarketWatchlistItemFromJSONTyped(json, false);
}
export function ListVaultMarketWatchlistItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWatchlistItem {
	if (json == null) return json;
	return {
		'addedAt': json['addedAt'],
		'markQuality': json['markQuality'] ?? undefined,
		'markCents': json['markCents'],
		'day': json['day'],
		'change24hBps': json['change24hBps'] ?? undefined,
		'change7dBps': json['change7dBps'] ?? undefined,
		'sparkline': ((json['sparkline'] as Array<any>).map(GetVaultMarketWidgetMarkResponsePointsFromJSON)),
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bookKey': json['bookKey'],
	};
}
export function ListVaultMarketWatchlistItemToJSON(value?: ListVaultMarketWatchlistItem | null): any {
	if (value == null) return value;
	return {
		'addedAt': value.addedAt,
		'markQuality': value.markQuality,
		'markCents': value.markCents,
		'day': value.day,
		'change24hBps': value.change24hBps,
		'change7dBps': value.change7dBps,
		'sparkline': ((value.sparkline as Array<any>).map(GetVaultMarketWidgetMarkResponsePointsToJSON)),
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'bookKey': value.bookKey,
	};
}
