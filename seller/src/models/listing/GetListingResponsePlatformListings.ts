import { exists } from '../../runtime.ts';
import { GetInventoryResponsePlatformListingsBundlePromo, GetInventoryResponsePlatformListingsBundlePromoFromJSON, GetInventoryResponsePlatformListingsBundlePromoToJSON } from '../inventory/GetInventoryResponsePlatformListingsBundlePromo.ts';
import { GetInventoryResponsePlatformListingsMeasurements, GetInventoryResponsePlatformListingsMeasurementsFromJSON, GetInventoryResponsePlatformListingsMeasurementsToJSON } from '../inventory/GetInventoryResponsePlatformListingsMeasurements.ts';
import { GetInventoryResponsePlatformListingsPersonalization, GetInventoryResponsePlatformListingsPersonalizationFromJSON, GetInventoryResponsePlatformListingsPersonalizationToJSON } from '../inventory/GetInventoryResponsePlatformListingsPersonalization.ts';
import { GetListingResponsePlatformListingsUnmatchedSale, GetListingResponsePlatformListingsUnmatchedSaleFromJSON, GetListingResponsePlatformListingsUnmatchedSaleToJSON } from './GetListingResponsePlatformListingsUnmatchedSale.ts';
export interface GetListingResponsePlatformListings {
	id: string;
	userId: string;
	platform: string;
	accountSlot: number;
	status: string;
	marketplaceId?: string | null;
	currency?: string | null;
	storefrontId?: string | null;
	platformConnectionId?: string | null;
	origin: GetListingResponsePlatformListingsOriginEnum;
	views: number;
	favorites: number;
	quantity: number;
	inventoryItemId?: string | null;
	delistedAt?: Date | null;
	soldAt?: Date | null;
	listingId: string;
	platformListingId: string;
	platformListingUrl?: string | null;
	stockLocation: string;
	listedAt?: Date | null;
	sharedAt?: Date | null;
	delistReason?: string | null;
	lastCheckedAt?: Date | null;
	commentsCount: number;
	impressions?: number | null;
	ctrBps?: number | null;
	viewsSemantics?: GetListingResponsePlatformListingsViewsSemanticsEnum;
	lastStatsSyncedAt?: Date | null;
	errorMessage?: string | null;
	delistRequestedAt?: Date | null;
	delistRequestedReason?: string | null;
	delistFailedAt?: Date | null;
	delistError?: string | null;
	delistErrorCode?: string | null;
	listedPrice?: string | null;
	crosslyPriceUsdCents?: number | null;
	crosslyPriceFxAsOf?: string | null;
	bundlePromo?: GetInventoryResponsePlatformListingsBundlePromo | null;
	hashtags?: Array<string> | null;
	isDraft: boolean;
	scheduledPublishAt?: Date | null;
	isDutchAuction: boolean;
	dutchStartCents?: number | null;
	dutchFloorCents?: number | null;
	dutchEndsAt?: Date | null;
	isPreOrder: boolean;
	expectedShipBy?: string | null;
	preorderDepositPercentBps?: number | null;
	boostedAt?: Date | null;
	imageCaption?: string | null;
	durationDays?: number | null;
	endsAt?: Date | null;
	bestOfferEnabled: boolean;
	bestOfferAutoAcceptCents?: number | null;
	bestOfferAutoDeclineCents?: number | null;
	aestheticTags?: Array<string> | null;
	personalization?: GetInventoryResponsePlatformListingsPersonalization | null;
	tryDays?: number | null;
	tryFeeCents?: number | null;
	subscribeDiscountBps?: number | null;
	measurements?: GetInventoryResponsePlatformListingsMeasurements | null;
	allowsLocalPickup: boolean;
	pickupRadiusMiles?: number | null;
	pickupLat?: string | null;
	pickupLng?: string | null;
	refurbishedTier?: string | null;
	refurbWarrantyMonths?: number | null;
	refurbBatteryPct?: number | null;
	charitySlug?: string | null;
	charityPercentBps?: number | null;
	crosslyReturnPolicyId?: string | null;
	crosslyShippingPolicyId?: string | null;
	crosslyPaymentPolicyId?: string | null;
	retailPriceCents?: number | null;
	restrictedCountries?: Array<string> | null;
	auctionExtendSeconds?: number | null;
	authenticationProviderSlug?: string | null;
	authenticationRequired: boolean;
	hasVariants: boolean;
	charityId?: string | null;
	minOrderQuantity: number;
	wholesaleUnitPriceCents?: number | null;
	wholesaleMinQuantity?: number | null;
	auctionReserveCents?: number | null;
	isGtc: boolean;
	handlingTimeDays: number;
	itemLocation?: string | null;
	itemLocationZip?: string | null;
	itemLocationCountry?: string | null;
	declaredShippingCost?: string | null;
	returnPolicyText?: string | null;
	lastDriftCheckedAt?: Date | null;
	web3OrderId?: string | null;
	verificationFailed: boolean;
	detailsPending: boolean;
	publishedOverrides?: { [key: string]: any; } | null;
	delistState?: GetListingResponsePlatformListingsDelistStateEnum;
	unmatchedSale?: GetListingResponsePlatformListingsUnmatchedSale | null;
}
export enum GetListingResponsePlatformListingsOriginEnum {
	Unknown = 'unknown',
	Published = 'published',
	Imported = 'imported',
	ExternalStub = 'external_stub',
	AppLinked = 'app_linked'
}/**
*/
export enum GetListingResponsePlatformListingsViewsSemanticsEnum {
	Lifetime = 'lifetime',
	Rolling7d = 'rolling7d',
	Rolling30d = 'rolling30d',
	Clicks = 'clicks'
}/**
*/
export enum GetListingResponsePlatformListingsDelistStateEnum {
	Pending = 'pending',
	Failed = 'failed'
}
export function GetListingResponsePlatformListingsFromJSON(json: any): GetListingResponsePlatformListings {
	return GetListingResponsePlatformListingsFromJSONTyped(json, false);
}
export function GetListingResponsePlatformListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingResponsePlatformListings {
	if (json == null) return json;
	return {
		'id': json['id'],
		'userId': json['userId'],
		'platform': json['platform'],
		'accountSlot': json['accountSlot'],
		'status': json['status'],
		'marketplaceId': json['marketplaceId'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'platformConnectionId': json['platformConnectionId'] ?? undefined,
		'origin': json['origin'],
		'views': json['views'],
		'favorites': json['favorites'],
		'quantity': json['quantity'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'delistedAt': !exists(json, 'delistedAt') ? undefined : (json['delistedAt'] === null ? null : new Date(json['delistedAt'])),
		'soldAt': !exists(json, 'soldAt') ? undefined : (json['soldAt'] === null ? null : new Date(json['soldAt'])),
		'listingId': json['listingId'],
		'platformListingId': json['platformListingId'],
		'platformListingUrl': json['platformListingUrl'] ?? undefined,
		'stockLocation': json['stockLocation'],
		'listedAt': !exists(json, 'listedAt') ? undefined : (json['listedAt'] === null ? null : new Date(json['listedAt'])),
		'sharedAt': !exists(json, 'sharedAt') ? undefined : (json['sharedAt'] === null ? null : new Date(json['sharedAt'])),
		'delistReason': json['delistReason'] ?? undefined,
		'lastCheckedAt': !exists(json, 'lastCheckedAt') ? undefined : (json['lastCheckedAt'] === null ? null : new Date(json['lastCheckedAt'])),
		'commentsCount': json['commentsCount'],
		'impressions': json['impressions'] ?? undefined,
		'ctrBps': json['ctrBps'] ?? undefined,
		'viewsSemantics': json['viewsSemantics'] ?? undefined,
		'lastStatsSyncedAt': !exists(json, 'lastStatsSyncedAt') ? undefined : (json['lastStatsSyncedAt'] === null ? null : new Date(json['lastStatsSyncedAt'])),
		'errorMessage': json['errorMessage'] ?? undefined,
		'delistRequestedAt': !exists(json, 'delistRequestedAt') ? undefined : (json['delistRequestedAt'] === null ? null : new Date(json['delistRequestedAt'])),
		'delistRequestedReason': json['delistRequestedReason'] ?? undefined,
		'delistFailedAt': !exists(json, 'delistFailedAt') ? undefined : (json['delistFailedAt'] === null ? null : new Date(json['delistFailedAt'])),
		'delistError': json['delistError'] ?? undefined,
		'delistErrorCode': json['delistErrorCode'] ?? undefined,
		'listedPrice': json['listedPrice'] ?? undefined,
		'crosslyPriceUsdCents': json['crosslyPriceUsdCents'] ?? undefined,
		'crosslyPriceFxAsOf': json['crosslyPriceFxAsOf'] ?? undefined,
		'bundlePromo': !exists(json, 'bundlePromo') ? undefined : GetInventoryResponsePlatformListingsBundlePromoFromJSON(json['bundlePromo']),
		'hashtags': json['hashtags'] ?? undefined,
		'isDraft': json['isDraft'],
		'scheduledPublishAt': !exists(json, 'scheduledPublishAt') ? undefined : (json['scheduledPublishAt'] === null ? null : new Date(json['scheduledPublishAt'])),
		'isDutchAuction': json['isDutchAuction'],
		'dutchStartCents': json['dutchStartCents'] ?? undefined,
		'dutchFloorCents': json['dutchFloorCents'] ?? undefined,
		'dutchEndsAt': !exists(json, 'dutchEndsAt') ? undefined : (json['dutchEndsAt'] === null ? null : new Date(json['dutchEndsAt'])),
		'isPreOrder': json['isPreOrder'],
		'expectedShipBy': json['expectedShipBy'] ?? undefined,
		'preorderDepositPercentBps': json['preorderDepositPercentBps'] ?? undefined,
		'boostedAt': !exists(json, 'boostedAt') ? undefined : (json['boostedAt'] === null ? null : new Date(json['boostedAt'])),
		'imageCaption': json['imageCaption'] ?? undefined,
		'durationDays': json['durationDays'] ?? undefined,
		'endsAt': !exists(json, 'endsAt') ? undefined : (json['endsAt'] === null ? null : new Date(json['endsAt'])),
		'bestOfferEnabled': json['bestOfferEnabled'],
		'bestOfferAutoAcceptCents': json['bestOfferAutoAcceptCents'] ?? undefined,
		'bestOfferAutoDeclineCents': json['bestOfferAutoDeclineCents'] ?? undefined,
		'aestheticTags': json['aestheticTags'] ?? undefined,
		'personalization': !exists(json, 'personalization') ? undefined : GetInventoryResponsePlatformListingsPersonalizationFromJSON(json['personalization']),
		'tryDays': json['tryDays'] ?? undefined,
		'tryFeeCents': json['tryFeeCents'] ?? undefined,
		'subscribeDiscountBps': json['subscribeDiscountBps'] ?? undefined,
		'measurements': !exists(json, 'measurements') ? undefined : GetInventoryResponsePlatformListingsMeasurementsFromJSON(json['measurements']),
		'allowsLocalPickup': json['allowsLocalPickup'],
		'pickupRadiusMiles': json['pickupRadiusMiles'] ?? undefined,
		'pickupLat': json['pickupLat'] ?? undefined,
		'pickupLng': json['pickupLng'] ?? undefined,
		'refurbishedTier': json['refurbishedTier'] ?? undefined,
		'refurbWarrantyMonths': json['refurbWarrantyMonths'] ?? undefined,
		'refurbBatteryPct': json['refurbBatteryPct'] ?? undefined,
		'charitySlug': json['charitySlug'] ?? undefined,
		'charityPercentBps': json['charityPercentBps'] ?? undefined,
		'crosslyReturnPolicyId': json['crosslyReturnPolicyId'] ?? undefined,
		'crosslyShippingPolicyId': json['crosslyShippingPolicyId'] ?? undefined,
		'crosslyPaymentPolicyId': json['crosslyPaymentPolicyId'] ?? undefined,
		'retailPriceCents': json['retailPriceCents'] ?? undefined,
		'restrictedCountries': json['restrictedCountries'] ?? undefined,
		'auctionExtendSeconds': json['auctionExtendSeconds'] ?? undefined,
		'authenticationProviderSlug': json['authenticationProviderSlug'] ?? undefined,
		'authenticationRequired': json['authenticationRequired'],
		'hasVariants': json['hasVariants'],
		'charityId': json['charityId'] ?? undefined,
		'minOrderQuantity': json['minOrderQuantity'],
		'wholesaleUnitPriceCents': json['wholesaleUnitPriceCents'] ?? undefined,
		'wholesaleMinQuantity': json['wholesaleMinQuantity'] ?? undefined,
		'auctionReserveCents': json['auctionReserveCents'] ?? undefined,
		'isGtc': json['isGtc'],
		'handlingTimeDays': json['handlingTimeDays'],
		'itemLocation': json['itemLocation'] ?? undefined,
		'itemLocationZip': json['itemLocationZip'] ?? undefined,
		'itemLocationCountry': json['itemLocationCountry'] ?? undefined,
		'declaredShippingCost': json['declaredShippingCost'] ?? undefined,
		'returnPolicyText': json['returnPolicyText'] ?? undefined,
		'lastDriftCheckedAt': !exists(json, 'lastDriftCheckedAt') ? undefined : (json['lastDriftCheckedAt'] === null ? null : new Date(json['lastDriftCheckedAt'])),
		'web3OrderId': json['web3OrderId'] ?? undefined,
		'verificationFailed': json['verificationFailed'],
		'detailsPending': json['detailsPending'],
		'publishedOverrides': json['publishedOverrides'] ?? undefined,
		'delistState': json['delistState'] ?? undefined,
		'unmatchedSale': !exists(json, 'unmatchedSale') ? undefined : GetListingResponsePlatformListingsUnmatchedSaleFromJSON(json['unmatchedSale']),
	};
}
export function GetListingResponsePlatformListingsToJSON(value?: GetListingResponsePlatformListings | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'userId': value.userId,
		'platform': value.platform,
		'accountSlot': value.accountSlot,
		'status': value.status,
		'marketplaceId': value.marketplaceId,
		'currency': value.currency,
		'storefrontId': value.storefrontId,
		'platformConnectionId': value.platformConnectionId,
		'origin': value.origin,
		'views': value.views,
		'favorites': value.favorites,
		'quantity': value.quantity,
		'inventoryItemId': value.inventoryItemId,
		'delistedAt': value.delistedAt === undefined ? undefined : (value.delistedAt === null ? null : value.delistedAt.toISOString()),
		'soldAt': value.soldAt === undefined ? undefined : (value.soldAt === null ? null : value.soldAt.toISOString()),
		'listingId': value.listingId,
		'platformListingId': value.platformListingId,
		'platformListingUrl': value.platformListingUrl,
		'stockLocation': value.stockLocation,
		'listedAt': value.listedAt === undefined ? undefined : (value.listedAt === null ? null : value.listedAt.toISOString()),
		'sharedAt': value.sharedAt === undefined ? undefined : (value.sharedAt === null ? null : value.sharedAt.toISOString()),
		'delistReason': value.delistReason,
		'lastCheckedAt': value.lastCheckedAt === undefined ? undefined : (value.lastCheckedAt === null ? null : value.lastCheckedAt.toISOString()),
		'commentsCount': value.commentsCount,
		'impressions': value.impressions,
		'ctrBps': value.ctrBps,
		'viewsSemantics': value.viewsSemantics,
		'lastStatsSyncedAt': value.lastStatsSyncedAt === undefined ? undefined : (value.lastStatsSyncedAt === null ? null : value.lastStatsSyncedAt.toISOString()),
		'errorMessage': value.errorMessage,
		'delistRequestedAt': value.delistRequestedAt === undefined ? undefined : (value.delistRequestedAt === null ? null : value.delistRequestedAt.toISOString()),
		'delistRequestedReason': value.delistRequestedReason,
		'delistFailedAt': value.delistFailedAt === undefined ? undefined : (value.delistFailedAt === null ? null : value.delistFailedAt.toISOString()),
		'delistError': value.delistError,
		'delistErrorCode': value.delistErrorCode,
		'listedPrice': value.listedPrice,
		'crosslyPriceUsdCents': value.crosslyPriceUsdCents,
		'crosslyPriceFxAsOf': value.crosslyPriceFxAsOf,
		'bundlePromo': GetInventoryResponsePlatformListingsBundlePromoToJSON(value.bundlePromo),
		'hashtags': value.hashtags,
		'isDraft': value.isDraft,
		'scheduledPublishAt': value.scheduledPublishAt === undefined ? undefined : (value.scheduledPublishAt === null ? null : value.scheduledPublishAt.toISOString()),
		'isDutchAuction': value.isDutchAuction,
		'dutchStartCents': value.dutchStartCents,
		'dutchFloorCents': value.dutchFloorCents,
		'dutchEndsAt': value.dutchEndsAt === undefined ? undefined : (value.dutchEndsAt === null ? null : value.dutchEndsAt.toISOString()),
		'isPreOrder': value.isPreOrder,
		'expectedShipBy': value.expectedShipBy,
		'preorderDepositPercentBps': value.preorderDepositPercentBps,
		'boostedAt': value.boostedAt === undefined ? undefined : (value.boostedAt === null ? null : value.boostedAt.toISOString()),
		'imageCaption': value.imageCaption,
		'durationDays': value.durationDays,
		'endsAt': value.endsAt === undefined ? undefined : (value.endsAt === null ? null : value.endsAt.toISOString()),
		'bestOfferEnabled': value.bestOfferEnabled,
		'bestOfferAutoAcceptCents': value.bestOfferAutoAcceptCents,
		'bestOfferAutoDeclineCents': value.bestOfferAutoDeclineCents,
		'aestheticTags': value.aestheticTags,
		'personalization': GetInventoryResponsePlatformListingsPersonalizationToJSON(value.personalization),
		'tryDays': value.tryDays,
		'tryFeeCents': value.tryFeeCents,
		'subscribeDiscountBps': value.subscribeDiscountBps,
		'measurements': GetInventoryResponsePlatformListingsMeasurementsToJSON(value.measurements),
		'allowsLocalPickup': value.allowsLocalPickup,
		'pickupRadiusMiles': value.pickupRadiusMiles,
		'pickupLat': value.pickupLat,
		'pickupLng': value.pickupLng,
		'refurbishedTier': value.refurbishedTier,
		'refurbWarrantyMonths': value.refurbWarrantyMonths,
		'refurbBatteryPct': value.refurbBatteryPct,
		'charitySlug': value.charitySlug,
		'charityPercentBps': value.charityPercentBps,
		'crosslyReturnPolicyId': value.crosslyReturnPolicyId,
		'crosslyShippingPolicyId': value.crosslyShippingPolicyId,
		'crosslyPaymentPolicyId': value.crosslyPaymentPolicyId,
		'retailPriceCents': value.retailPriceCents,
		'restrictedCountries': value.restrictedCountries,
		'auctionExtendSeconds': value.auctionExtendSeconds,
		'authenticationProviderSlug': value.authenticationProviderSlug,
		'authenticationRequired': value.authenticationRequired,
		'hasVariants': value.hasVariants,
		'charityId': value.charityId,
		'minOrderQuantity': value.minOrderQuantity,
		'wholesaleUnitPriceCents': value.wholesaleUnitPriceCents,
		'wholesaleMinQuantity': value.wholesaleMinQuantity,
		'auctionReserveCents': value.auctionReserveCents,
		'isGtc': value.isGtc,
		'handlingTimeDays': value.handlingTimeDays,
		'itemLocation': value.itemLocation,
		'itemLocationZip': value.itemLocationZip,
		'itemLocationCountry': value.itemLocationCountry,
		'declaredShippingCost': value.declaredShippingCost,
		'returnPolicyText': value.returnPolicyText,
		'lastDriftCheckedAt': value.lastDriftCheckedAt === undefined ? undefined : (value.lastDriftCheckedAt === null ? null : value.lastDriftCheckedAt.toISOString()),
		'web3OrderId': value.web3OrderId,
		'verificationFailed': value.verificationFailed,
		'detailsPending': value.detailsPending,
		'publishedOverrides': value.publishedOverrides,
		'delistState': value.delistState,
		'unmatchedSale': GetListingResponsePlatformListingsUnmatchedSaleToJSON(value.unmatchedSale),
	};
}
