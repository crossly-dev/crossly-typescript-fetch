import { exists } from '../../runtime.ts';
import { ListProductFeedsItemFilters, ListProductFeedsItemFiltersFromJSON, ListProductFeedsItemFiltersToJSON } from './ListProductFeedsItemFilters.ts';
import { ListProductFeedsItemFormatLabels, ListProductFeedsItemFormatLabelsFromJSON, ListProductFeedsItemFormatLabelsToJSON } from './ListProductFeedsItemFormatLabels.ts';
import { ListProductFeedsItemFormatsItem, ListProductFeedsItemFormatsItemFromJSON, ListProductFeedsItemFormatsItemToJSON } from './ListProductFeedsItemFormatsItem.ts';
import { ListProductFeedsItemLastStats, ListProductFeedsItemLastStatsFromJSON, ListProductFeedsItemLastStatsToJSON } from './ListProductFeedsItemLastStats.ts';
import { ListProductFeedsItemSettings, ListProductFeedsItemSettingsFromJSON, ListProductFeedsItemSettingsToJSON } from './ListProductFeedsItemSettings.ts';
export interface ListProductFeedsItem {
	id: string;
	storefrontId?: string | null;
	channel: ListProductFeedsItemChannelEnum;
	channelLabel: string;
	kind: ListProductFeedsItemKindEnum;
	name: string;
	format: ListProductFeedsItemFormatEnum;
	formats: Array<ListProductFeedsItemFormatsItem>;
	formatLabels: ListProductFeedsItemFormatLabels;
	enabled: boolean;
	url: string;
	urls: ListProductFeedsItemFormatLabels;
	destination: string;
	recommendedSchedule: string;
	filters: ListProductFeedsItemFilters;
	settings: ListProductFeedsItemSettings;
	tokenRotatedAt?: string | null;
	/** While the previous URL still answers (a rotation's grace window), its end. */
	previousUrlExpiresAt?: string | null;
	lastFetchedAt?: string | null;
	lastFetchedBy?: string | null;
	fetchCount: number;
	lastItemCount?: number | null;
	lastStats?: ListProductFeedsItemLastStats | null;
	createdAt: string;
	updatedAt: string;
}
export enum ListProductFeedsItemChannelEnum {
	Json = 'json',
	Google = 'google',
	Csv = 'csv',
	Tiktok = 'tiktok',
	Meta = 'meta',
	Pinterest = 'pinterest',
	Bing = 'bing',
	Snapchat = 'snapchat',
	Rss = 'rss'
}/**
*/
export enum ListProductFeedsItemKindEnum {
	Marketplace = 'marketplace',
	Generic = 'generic'
}/**
*/
export enum ListProductFeedsItemFormatEnum {
	Json = 'json',
	Csv = 'csv',
	Xml = 'xml',
	Tsv = 'tsv',
	Atom = 'atom'
}
export function ListProductFeedsItemFromJSON(json: any): ListProductFeedsItem {
	return ListProductFeedsItemFromJSONTyped(json, false);
}
export function ListProductFeedsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'channel': json['channel'],
		'channelLabel': json['channelLabel'],
		'kind': json['kind'],
		'name': json['name'],
		'format': json['format'],
		'formats': ((json['formats'] as Array<any>).map(ListProductFeedsItemFormatsItemFromJSON)),
		'formatLabels': ListProductFeedsItemFormatLabelsFromJSON(json['formatLabels']),
		'enabled': json['enabled'],
		'url': json['url'],
		'urls': ListProductFeedsItemFormatLabelsFromJSON(json['urls']),
		'destination': json['destination'],
		'recommendedSchedule': json['recommendedSchedule'],
		'filters': ListProductFeedsItemFiltersFromJSON(json['filters']),
		'settings': ListProductFeedsItemSettingsFromJSON(json['settings']),
		'tokenRotatedAt': json['tokenRotatedAt'] ?? undefined,
		'previousUrlExpiresAt': json['previousUrlExpiresAt'] ?? undefined,
		'lastFetchedAt': json['lastFetchedAt'] ?? undefined,
		'lastFetchedBy': json['lastFetchedBy'] ?? undefined,
		'fetchCount': json['fetchCount'],
		'lastItemCount': json['lastItemCount'] ?? undefined,
		'lastStats': !exists(json, 'lastStats') ? undefined : ListProductFeedsItemLastStatsFromJSON(json['lastStats']),
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListProductFeedsItemToJSON(value?: ListProductFeedsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'storefrontId': value.storefrontId,
		'channel': value.channel,
		'channelLabel': value.channelLabel,
		'kind': value.kind,
		'name': value.name,
		'format': value.format,
		'formats': ((value.formats as Array<any>).map(ListProductFeedsItemFormatsItemToJSON)),
		'formatLabels': ListProductFeedsItemFormatLabelsToJSON(value.formatLabels),
		'enabled': value.enabled,
		'url': value.url,
		'urls': ListProductFeedsItemFormatLabelsToJSON(value.urls),
		'destination': value.destination,
		'recommendedSchedule': value.recommendedSchedule,
		'filters': ListProductFeedsItemFiltersToJSON(value.filters),
		'settings': ListProductFeedsItemSettingsToJSON(value.settings),
		'tokenRotatedAt': value.tokenRotatedAt,
		'previousUrlExpiresAt': value.previousUrlExpiresAt,
		'lastFetchedAt': value.lastFetchedAt,
		'lastFetchedBy': value.lastFetchedBy,
		'fetchCount': value.fetchCount,
		'lastItemCount': value.lastItemCount,
		'lastStats': ListProductFeedsItemLastStatsToJSON(value.lastStats),
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
