import { exists } from '../../runtime.ts';
import { CreateProductFeedCopyResponseCreatedFormatsItem, CreateProductFeedCopyResponseCreatedFormatsItemFromJSON, CreateProductFeedCopyResponseCreatedFormatsItemToJSON } from './CreateProductFeedCopyResponseCreatedFormatsItem.ts';
import { CreateProductFeedCopyResponseCreatedLastStats, CreateProductFeedCopyResponseCreatedLastStatsFromJSON, CreateProductFeedCopyResponseCreatedLastStatsToJSON } from './CreateProductFeedCopyResponseCreatedLastStats.ts';
import { CreateProductFeedCopyResponseCreatedSettings, CreateProductFeedCopyResponseCreatedSettingsFromJSON, CreateProductFeedCopyResponseCreatedSettingsToJSON } from './CreateProductFeedCopyResponseCreatedSettings.ts';
import { ListProductFeedsItemFilters, ListProductFeedsItemFiltersFromJSON, ListProductFeedsItemFiltersToJSON } from './ListProductFeedsItemFilters.ts';
import { ListProductFeedsItemFormatLabels, ListProductFeedsItemFormatLabelsFromJSON, ListProductFeedsItemFormatLabelsToJSON } from './ListProductFeedsItemFormatLabels.ts';
export interface CreateProductFeedCopyResponseCreated {
	id: string;
	storefrontId?: string | null;
	channel: CreateProductFeedCopyResponseCreatedChannelEnum;
	channelLabel: string;
	kind: CreateProductFeedCopyResponseCreatedKindEnum;
	name: string;
	format: CreateProductFeedCopyResponseCreatedFormatEnum;
	formats: Array<CreateProductFeedCopyResponseCreatedFormatsItem>;
	formatLabels: ListProductFeedsItemFormatLabels;
	enabled: boolean;
	url: string;
	urls: ListProductFeedsItemFormatLabels;
	destination: string;
	recommendedSchedule: string;
	filters: ListProductFeedsItemFilters;
	settings: CreateProductFeedCopyResponseCreatedSettings;
	tokenRotatedAt?: string | null;
	/** While the previous URL still answers (a rotation's grace window), its end. */
	previousUrlExpiresAt?: string | null;
	lastFetchedAt?: string | null;
	lastFetchedBy?: string | null;
	fetchCount: number;
	lastItemCount?: number | null;
	lastStats?: CreateProductFeedCopyResponseCreatedLastStats | null;
	createdAt: string;
	updatedAt: string;
}
export enum CreateProductFeedCopyResponseCreatedChannelEnum {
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
export enum CreateProductFeedCopyResponseCreatedKindEnum {
	Marketplace = 'marketplace',
	Generic = 'generic'
}/**
*/
export enum CreateProductFeedCopyResponseCreatedFormatEnum {
	Json = 'json',
	Csv = 'csv',
	Xml = 'xml',
	Tsv = 'tsv',
	Atom = 'atom'
}
export function CreateProductFeedCopyResponseCreatedFromJSON(json: any): CreateProductFeedCopyResponseCreated {
	return CreateProductFeedCopyResponseCreatedFromJSONTyped(json, false);
}
export function CreateProductFeedCopyResponseCreatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedCopyResponseCreated {
	if (json == null) return json;
	return {
		'id': json['id'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'channel': json['channel'],
		'channelLabel': json['channelLabel'],
		'kind': json['kind'],
		'name': json['name'],
		'format': json['format'],
		'formats': ((json['formats'] as Array<any>).map(CreateProductFeedCopyResponseCreatedFormatsItemFromJSON)),
		'formatLabels': ListProductFeedsItemFormatLabelsFromJSON(json['formatLabels']),
		'enabled': json['enabled'],
		'url': json['url'],
		'urls': ListProductFeedsItemFormatLabelsFromJSON(json['urls']),
		'destination': json['destination'],
		'recommendedSchedule': json['recommendedSchedule'],
		'filters': ListProductFeedsItemFiltersFromJSON(json['filters']),
		'settings': CreateProductFeedCopyResponseCreatedSettingsFromJSON(json['settings']),
		'tokenRotatedAt': json['tokenRotatedAt'] ?? undefined,
		'previousUrlExpiresAt': json['previousUrlExpiresAt'] ?? undefined,
		'lastFetchedAt': json['lastFetchedAt'] ?? undefined,
		'lastFetchedBy': json['lastFetchedBy'] ?? undefined,
		'fetchCount': json['fetchCount'],
		'lastItemCount': json['lastItemCount'] ?? undefined,
		'lastStats': !exists(json, 'lastStats') ? undefined : CreateProductFeedCopyResponseCreatedLastStatsFromJSON(json['lastStats']),
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function CreateProductFeedCopyResponseCreatedToJSON(value?: CreateProductFeedCopyResponseCreated | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'storefrontId': value.storefrontId,
		'channel': value.channel,
		'channelLabel': value.channelLabel,
		'kind': value.kind,
		'name': value.name,
		'format': value.format,
		'formats': ((value.formats as Array<any>).map(CreateProductFeedCopyResponseCreatedFormatsItemToJSON)),
		'formatLabels': ListProductFeedsItemFormatLabelsToJSON(value.formatLabels),
		'enabled': value.enabled,
		'url': value.url,
		'urls': ListProductFeedsItemFormatLabelsToJSON(value.urls),
		'destination': value.destination,
		'recommendedSchedule': value.recommendedSchedule,
		'filters': ListProductFeedsItemFiltersToJSON(value.filters),
		'settings': CreateProductFeedCopyResponseCreatedSettingsToJSON(value.settings),
		'tokenRotatedAt': value.tokenRotatedAt,
		'previousUrlExpiresAt': value.previousUrlExpiresAt,
		'lastFetchedAt': value.lastFetchedAt,
		'lastFetchedBy': value.lastFetchedBy,
		'fetchCount': value.fetchCount,
		'lastItemCount': value.lastItemCount,
		'lastStats': CreateProductFeedCopyResponseCreatedLastStatsToJSON(value.lastStats),
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
