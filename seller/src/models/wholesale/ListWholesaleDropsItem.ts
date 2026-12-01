import { exists } from '../../runtime.ts';
import { ListWholesaleDropsItemReservations, ListWholesaleDropsItemReservationsFromJSON, ListWholesaleDropsItemReservationsToJSON } from './ListWholesaleDropsItemReservations.ts';
export interface ListWholesaleDropsItem {
	id: string;
	name: string;
	createdAt: Date;
	updatedAt: Date;
	description?: string | null;
	status: string;
	releasedAt?: Date | null;
	storefrontId?: string | null;
	published: boolean;
	endsAt?: Date | null;
	supplierName?: string | null;
	sellerUserId: string;
	format: string;
	config: { [key: string]: any; };
	coverImageUrl?: string | null;
	platformListingIds?: Array<string> | null;
	dropAt: Date;
	partnerId?: string | null;
	wholesaleUnitCostCents?: number | null;
	unitsPurchased?: number | null;
	poReference?: string | null;
	retailUnitPriceCents?: number | null;
	buyerApiEnabled: boolean;
	perCustomerLimit?: number | null;
	previewFrom?: Date | null;
	publishedAt?: Date | null;
	reviewNote?: string | null;
	reviewedAt?: Date | null;
	placements: Array<string>;
	announceAt?: Date | null;
	countdownAt?: Date | null;
	pausedAt?: Date | null;
	liveStreamId?: string | null;
	eventId?: string | null;
	spatialDropId?: string | null;
	timezone?: string | null;
	featuredStatus?: string | null;
	audience: string;
	audienceCatalogId?: string | null;
	dropKind: string;
	depositBps?: number | null;
	shipBy?: string | null;
	balanceNetDays?: number | null;
	listingCount: number;
	catalogName?: string | null;
	reservations: ListWholesaleDropsItemReservations;
}
export function ListWholesaleDropsItemFromJSON(json: any): ListWholesaleDropsItem {
	return ListWholesaleDropsItemFromJSONTyped(json, false);
}
export function ListWholesaleDropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleDropsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'description': json['description'] ?? undefined,
		'status': json['status'],
		'releasedAt': !exists(json, 'releasedAt') ? undefined : (json['releasedAt'] === null ? null : new Date(json['releasedAt'])),
		'storefrontId': json['storefrontId'] ?? undefined,
		'published': json['published'],
		'endsAt': !exists(json, 'endsAt') ? undefined : (json['endsAt'] === null ? null : new Date(json['endsAt'])),
		'supplierName': json['supplierName'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'format': json['format'],
		'config': json['config'],
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'platformListingIds': json['platformListingIds'] ?? undefined,
		'dropAt': (new Date(json['dropAt'])),
		'partnerId': json['partnerId'] ?? undefined,
		'wholesaleUnitCostCents': json['wholesaleUnitCostCents'] ?? undefined,
		'unitsPurchased': json['unitsPurchased'] ?? undefined,
		'poReference': json['poReference'] ?? undefined,
		'retailUnitPriceCents': json['retailUnitPriceCents'] ?? undefined,
		'buyerApiEnabled': json['buyerApiEnabled'],
		'perCustomerLimit': json['perCustomerLimit'] ?? undefined,
		'previewFrom': !exists(json, 'previewFrom') ? undefined : (json['previewFrom'] === null ? null : new Date(json['previewFrom'])),
		'publishedAt': !exists(json, 'publishedAt') ? undefined : (json['publishedAt'] === null ? null : new Date(json['publishedAt'])),
		'reviewNote': json['reviewNote'] ?? undefined,
		'reviewedAt': !exists(json, 'reviewedAt') ? undefined : (json['reviewedAt'] === null ? null : new Date(json['reviewedAt'])),
		'placements': json['placements'],
		'announceAt': !exists(json, 'announceAt') ? undefined : (json['announceAt'] === null ? null : new Date(json['announceAt'])),
		'countdownAt': !exists(json, 'countdownAt') ? undefined : (json['countdownAt'] === null ? null : new Date(json['countdownAt'])),
		'pausedAt': !exists(json, 'pausedAt') ? undefined : (json['pausedAt'] === null ? null : new Date(json['pausedAt'])),
		'liveStreamId': json['liveStreamId'] ?? undefined,
		'eventId': json['eventId'] ?? undefined,
		'spatialDropId': json['spatialDropId'] ?? undefined,
		'timezone': json['timezone'] ?? undefined,
		'featuredStatus': json['featuredStatus'] ?? undefined,
		'audience': json['audience'],
		'audienceCatalogId': json['audienceCatalogId'] ?? undefined,
		'dropKind': json['dropKind'],
		'depositBps': json['depositBps'] ?? undefined,
		'shipBy': json['shipBy'] ?? undefined,
		'balanceNetDays': json['balanceNetDays'] ?? undefined,
		'listingCount': json['listingCount'],
		'catalogName': json['catalogName'] ?? undefined,
		'reservations': ListWholesaleDropsItemReservationsFromJSON(json['reservations']),
	};
}
export function ListWholesaleDropsItemToJSON(value?: ListWholesaleDropsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'description': value.description,
		'status': value.status,
		'releasedAt': value.releasedAt === undefined ? undefined : (value.releasedAt === null ? null : value.releasedAt.toISOString()),
		'storefrontId': value.storefrontId,
		'published': value.published,
		'endsAt': value.endsAt === undefined ? undefined : (value.endsAt === null ? null : value.endsAt.toISOString()),
		'supplierName': value.supplierName,
		'sellerUserId': value.sellerUserId,
		'format': value.format,
		'config': value.config,
		'coverImageUrl': value.coverImageUrl,
		'platformListingIds': value.platformListingIds,
		'dropAt': (value.dropAt.toISOString()),
		'partnerId': value.partnerId,
		'wholesaleUnitCostCents': value.wholesaleUnitCostCents,
		'unitsPurchased': value.unitsPurchased,
		'poReference': value.poReference,
		'retailUnitPriceCents': value.retailUnitPriceCents,
		'buyerApiEnabled': value.buyerApiEnabled,
		'perCustomerLimit': value.perCustomerLimit,
		'previewFrom': value.previewFrom === undefined ? undefined : (value.previewFrom === null ? null : value.previewFrom.toISOString()),
		'publishedAt': value.publishedAt === undefined ? undefined : (value.publishedAt === null ? null : value.publishedAt.toISOString()),
		'reviewNote': value.reviewNote,
		'reviewedAt': value.reviewedAt === undefined ? undefined : (value.reviewedAt === null ? null : value.reviewedAt.toISOString()),
		'placements': value.placements,
		'announceAt': value.announceAt === undefined ? undefined : (value.announceAt === null ? null : value.announceAt.toISOString()),
		'countdownAt': value.countdownAt === undefined ? undefined : (value.countdownAt === null ? null : value.countdownAt.toISOString()),
		'pausedAt': value.pausedAt === undefined ? undefined : (value.pausedAt === null ? null : value.pausedAt.toISOString()),
		'liveStreamId': value.liveStreamId,
		'eventId': value.eventId,
		'spatialDropId': value.spatialDropId,
		'timezone': value.timezone,
		'featuredStatus': value.featuredStatus,
		'audience': value.audience,
		'audienceCatalogId': value.audienceCatalogId,
		'dropKind': value.dropKind,
		'depositBps': value.depositBps,
		'shipBy': value.shipBy,
		'balanceNetDays': value.balanceNetDays,
		'listingCount': value.listingCount,
		'catalogName': value.catalogName,
		'reservations': ListWholesaleDropsItemReservationsToJSON(value.reservations),
	};
}
