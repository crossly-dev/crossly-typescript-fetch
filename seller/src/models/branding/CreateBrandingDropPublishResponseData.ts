import { exists } from '../../runtime.ts';
import { CreateBrandingDropPublishResponseDataConfig, CreateBrandingDropPublishResponseDataConfigFromJSON, CreateBrandingDropPublishResponseDataConfigToJSON } from './CreateBrandingDropPublishResponseDataConfig.ts';
import { ListBrandingDropsItemCounts, ListBrandingDropsItemCountsFromJSON, ListBrandingDropsItemCountsToJSON } from './ListBrandingDropsItemCounts.ts';
import { ListBrandingDropsItemLinkedGroupBuy, ListBrandingDropsItemLinkedGroupBuyFromJSON, ListBrandingDropsItemLinkedGroupBuyToJSON } from './ListBrandingDropsItemLinkedGroupBuy.ts';
import { ListBrandingDropsItemReleases, ListBrandingDropsItemReleasesFromJSON, ListBrandingDropsItemReleasesToJSON } from './ListBrandingDropsItemReleases.ts';
import { ListBrandingDropsItemRestockListings, ListBrandingDropsItemRestockListingsFromJSON, ListBrandingDropsItemRestockListingsToJSON } from './ListBrandingDropsItemRestockListings.ts';
import { ListBrandingDropsItemWaves, ListBrandingDropsItemWavesFromJSON, ListBrandingDropsItemWavesToJSON } from './ListBrandingDropsItemWaves.ts';
export interface CreateBrandingDropPublishResponseData {
	id: string;
	name: string;
	description?: string | null;
	coverImageUrl?: string | null;
	storefrontId?: string | null;
	status: string;
	phase: CreateBrandingDropPublishResponseDataPhaseEnum;
	format: string;
	placements: Array<string>;
	announceAt?: string | null;
	countdownAt?: string | null;
	dropAt: string;
	endsAt?: string | null;
	pausedAt?: string | null;
	timezone?: string | null;
	liveStreamId?: string | null;
	eventId?: string | null;
	spatialDropId?: string | null;
	featuredStatus?: string | null;
	partnerId?: string | null;
	reviewNote?: string | null;
	config: CreateBrandingDropPublishResponseDataConfig;
	waves: Array<ListBrandingDropsItemWaves>;
	counts: ListBrandingDropsItemCounts;
	/** Units on offer now (released waves, else the format's units), null = the listings' stock. */
	unitsAvailable?: number | null;
	/** The dutch price right now, else the configured price. */
	currentPriceCents?: number | null;
	href: string;
	linkedGroupBuy?: ListBrandingDropsItemLinkedGroupBuy | null;
	/** E5: the drop's Crossly listings with their stock now; only set by getSellerDrop. */
	restockListings?: Array<ListBrandingDropsItemRestockListings> | null;
	/** Drop everywhere: the other marketplaces the drop releases on (config.release.platforms). */
	releasePlatforms: Array<string>;
	/** Drop everywhere: each marketplace's release state from the publish results; only set by getSellerDrop. */
	releases?: Array<ListBrandingDropsItemReleases> | null;
	createdAt: string;
	updatedAt: string;
}
export enum CreateBrandingDropPublishResponseDataPhaseEnum {
	Live = 'live',
	Paused = 'paused',
	Over = 'over',
	Hidden = 'hidden',
	Announced = 'announced',
	Countdown = 'countdown'
}
export function CreateBrandingDropPublishResponseDataFromJSON(json: any): CreateBrandingDropPublishResponseData {
	return CreateBrandingDropPublishResponseDataFromJSONTyped(json, false);
}
export function CreateBrandingDropPublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'status': json['status'],
		'phase': json['phase'],
		'format': json['format'],
		'placements': json['placements'],
		'announceAt': json['announceAt'] ?? undefined,
		'countdownAt': json['countdownAt'] ?? undefined,
		'dropAt': json['dropAt'],
		'endsAt': json['endsAt'] ?? undefined,
		'pausedAt': json['pausedAt'] ?? undefined,
		'timezone': json['timezone'] ?? undefined,
		'liveStreamId': json['liveStreamId'] ?? undefined,
		'eventId': json['eventId'] ?? undefined,
		'spatialDropId': json['spatialDropId'] ?? undefined,
		'featuredStatus': json['featuredStatus'] ?? undefined,
		'partnerId': json['partnerId'] ?? undefined,
		'reviewNote': json['reviewNote'] ?? undefined,
		'config': CreateBrandingDropPublishResponseDataConfigFromJSON(json['config']),
		'waves': ((json['waves'] as Array<any>).map(ListBrandingDropsItemWavesFromJSON)),
		'counts': ListBrandingDropsItemCountsFromJSON(json['counts']),
		'unitsAvailable': json['unitsAvailable'] ?? undefined,
		'currentPriceCents': json['currentPriceCents'] ?? undefined,
		'href': json['href'],
		'linkedGroupBuy': !exists(json, 'linkedGroupBuy') ? undefined : ListBrandingDropsItemLinkedGroupBuyFromJSON(json['linkedGroupBuy']),
		'restockListings': !exists(json, 'restockListings') ? undefined : (json['restockListings'] === null ? null : (json['restockListings'] as Array<any>).map(ListBrandingDropsItemRestockListingsFromJSON)),
		'releasePlatforms': json['releasePlatforms'],
		'releases': !exists(json, 'releases') ? undefined : (json['releases'] === null ? null : (json['releases'] as Array<any>).map(ListBrandingDropsItemReleasesFromJSON)),
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function CreateBrandingDropPublishResponseDataToJSON(value?: CreateBrandingDropPublishResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'storefrontId': value.storefrontId,
		'status': value.status,
		'phase': value.phase,
		'format': value.format,
		'placements': value.placements,
		'announceAt': value.announceAt,
		'countdownAt': value.countdownAt,
		'dropAt': value.dropAt,
		'endsAt': value.endsAt,
		'pausedAt': value.pausedAt,
		'timezone': value.timezone,
		'liveStreamId': value.liveStreamId,
		'eventId': value.eventId,
		'spatialDropId': value.spatialDropId,
		'featuredStatus': value.featuredStatus,
		'partnerId': value.partnerId,
		'reviewNote': value.reviewNote,
		'config': CreateBrandingDropPublishResponseDataConfigToJSON(value.config),
		'waves': ((value.waves as Array<any>).map(ListBrandingDropsItemWavesToJSON)),
		'counts': ListBrandingDropsItemCountsToJSON(value.counts),
		'unitsAvailable': value.unitsAvailable,
		'currentPriceCents': value.currentPriceCents,
		'href': value.href,
		'linkedGroupBuy': ListBrandingDropsItemLinkedGroupBuyToJSON(value.linkedGroupBuy),
		'restockListings': value.restockListings === undefined ? undefined : (value.restockListings === null ? null : (value.restockListings as Array<any>).map(ListBrandingDropsItemRestockListingsToJSON)),
		'releasePlatforms': value.releasePlatforms,
		'releases': value.releases === undefined ? undefined : (value.releases === null ? null : (value.releases as Array<any>).map(ListBrandingDropsItemReleasesToJSON)),
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
