import { exists } from '../../runtime.ts';
import { CreateBrandingDropResponseDataDropConfig, CreateBrandingDropResponseDataDropConfigFromJSON, CreateBrandingDropResponseDataDropConfigToJSON } from './CreateBrandingDropResponseDataDropConfig.ts';
import { ListBrandingDropsItemCounts, ListBrandingDropsItemCountsFromJSON, ListBrandingDropsItemCountsToJSON } from './ListBrandingDropsItemCounts.ts';
import { ListBrandingDropsItemLinkedGroupBuy, ListBrandingDropsItemLinkedGroupBuyFromJSON, ListBrandingDropsItemLinkedGroupBuyToJSON } from './ListBrandingDropsItemLinkedGroupBuy.ts';
export interface CreateBrandingDropResponseDataDrop {
	id: string;
	name: string;
	description?: string | null;
	coverImageUrl?: string | null;
	storefrontId?: string | null;
	status: string;
	phase: CreateBrandingDropResponseDataDropPhaseEnum;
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
	config: CreateBrandingDropResponseDataDropConfig;
	waves: Array<{ [key: string]: any; }>;
	counts: ListBrandingDropsItemCounts;
	/** Units on offer now (released waves, else the format's units), null = the listings' stock. */
	unitsAvailable?: number | null;
	/** The dutch price right now, else the configured price. */
	currentPriceCents?: number | null;
	href: string;
	linkedGroupBuy?: ListBrandingDropsItemLinkedGroupBuy | null;
	/** E5: the drop's Crossly listings with their stock now; only set by getSellerDrop. */
	restockListings?: Array<{ [key: string]: any; }> | null;
	/** Drop everywhere: the other marketplaces the drop releases on (config.release.platforms). */
	releasePlatforms: Array<string>;
	/** Drop everywhere: each marketplace's release state from the publish results; only set by getSellerDrop. */
	releases?: Array<{ [key: string]: any; }> | null;
	createdAt: string;
	updatedAt: string;
}
export enum CreateBrandingDropResponseDataDropPhaseEnum {
	Live = 'live',
	Paused = 'paused',
	Over = 'over',
	Hidden = 'hidden',
	Announced = 'announced',
	Countdown = 'countdown'
}
export function CreateBrandingDropResponseDataDropFromJSON(json: any): CreateBrandingDropResponseDataDrop {
	return CreateBrandingDropResponseDataDropFromJSONTyped(json, false);
}
export function CreateBrandingDropResponseDataDropFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropResponseDataDrop {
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
		'config': CreateBrandingDropResponseDataDropConfigFromJSON(json['config']),
		'waves': json['waves'],
		'counts': ListBrandingDropsItemCountsFromJSON(json['counts']),
		'unitsAvailable': json['unitsAvailable'] ?? undefined,
		'currentPriceCents': json['currentPriceCents'] ?? undefined,
		'href': json['href'],
		'linkedGroupBuy': !exists(json, 'linkedGroupBuy') ? undefined : ListBrandingDropsItemLinkedGroupBuyFromJSON(json['linkedGroupBuy']),
		'restockListings': json['restockListings'] ?? undefined,
		'releasePlatforms': json['releasePlatforms'],
		'releases': json['releases'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function CreateBrandingDropResponseDataDropToJSON(value?: CreateBrandingDropResponseDataDrop | null): any {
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
		'config': CreateBrandingDropResponseDataDropConfigToJSON(value.config),
		'waves': value.waves,
		'counts': ListBrandingDropsItemCountsToJSON(value.counts),
		'unitsAvailable': value.unitsAvailable,
		'currentPriceCents': value.currentPriceCents,
		'href': value.href,
		'linkedGroupBuy': ListBrandingDropsItemLinkedGroupBuyToJSON(value.linkedGroupBuy),
		'restockListings': value.restockListings,
		'releasePlatforms': value.releasePlatforms,
		'releases': value.releases,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
