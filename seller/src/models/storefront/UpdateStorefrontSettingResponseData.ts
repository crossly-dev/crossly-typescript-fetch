import { exists } from '../../runtime.ts';
import { UpdateStorefrontSettingResponseDataPolicySource, UpdateStorefrontSettingResponseDataPolicySourceFromJSON, UpdateStorefrontSettingResponseDataPolicySourceToJSON } from './UpdateStorefrontSettingResponseDataPolicySource.ts';
import { UpdateStorefrontSettingResponseDataPolicySummary, UpdateStorefrontSettingResponseDataPolicySummaryFromJSON, UpdateStorefrontSettingResponseDataPolicySummaryToJSON } from './UpdateStorefrontSettingResponseDataPolicySummary.ts';
import { UpdateStorefrontSettingResponseDataStorePolicies, UpdateStorefrontSettingResponseDataStorePoliciesFromJSON, UpdateStorefrontSettingResponseDataStorePoliciesToJSON } from './UpdateStorefrontSettingResponseDataStorePolicies.ts';
export interface UpdateStorefrontSettingResponseData {
	storePolicies: UpdateStorefrontSettingResponseDataStorePolicies;
	offersFreeShipping?: boolean | null;
	freeShippingThresholdCents?: number | null;
	offersLocalPickup?: boolean | null;
	localCourierEnabled?: boolean | null;
	acceptsLayaway?: boolean | null;
	sellerProtections?: Array<string> | null;
	requestArrivalCondition?: boolean | null;
	arrivalConditionWindowHours?: number | null;
	theme?: { [key: string]: any; } | null;
	updatedAt: Date;
	storefrontId: string;
	published: boolean;
	publishedAt?: Date | null;
	bio?: string | null;
	tagline?: string | null;
	bannerImageUrl?: string | null;
	bundleDiscountBps: number;
	shipFromZip?: string | null;
	featuredListingIds?: Array<string> | null;
	shipFromCity?: string | null;
	shipFromState?: string | null;
	shipFromCountry?: string | null;
	acceptsCustomOrders: boolean;
	customDomain?: string | null;
	customDomainVerifiedAt?: Date | null;
	logoImageUrl?: string | null;
	seoTitle?: string | null;
	seoDescription?: string | null;
	autoShareHours?: number | null;
	lastSharedAt?: Date | null;
	returnName?: string | null;
	returnStreet1?: string | null;
	returnStreet2?: string | null;
	returnCity?: string | null;
	returnState?: string | null;
	returnZip?: string | null;
	returnCountry?: string | null;
	shipFromAddressId?: string | null;
	returnAddressId?: string | null;
	matchOwnPrices: boolean;
	shippingPresetId?: string | null;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	sitePublishedAt?: Date | null;
	siteDraftUpdatedAt?: Date | null;
	siteEnabled: boolean;
	brandingDefaults: { [key: string]: any; };
	tradeSitePublishedAt?: Date | null;
	tradeSiteDraftUpdatedAt?: Date | null;
	tradeSiteEnabled: boolean;
	tradeSiteGating: UpdateStorefrontSettingResponseDataTradeSiteGatingEnum;
	policySummary: UpdateStorefrontSettingResponseDataPolicySummary;
	policySource: UpdateStorefrontSettingResponseDataPolicySource;
	usesOwnPolicy: boolean;
}
export enum UpdateStorefrontSettingResponseDataTradeSiteGatingEnum {
	Public = 'public',
	ApprovedOnly = 'approved_only',
	PricesPrivate = 'prices_private'
}
export function UpdateStorefrontSettingResponseDataFromJSON(json: any): UpdateStorefrontSettingResponseData {
	return UpdateStorefrontSettingResponseDataFromJSONTyped(json, false);
}
export function UpdateStorefrontSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontSettingResponseData {
	if (json == null) return json;
	return {
		'storePolicies': UpdateStorefrontSettingResponseDataStorePoliciesFromJSON(json['storePolicies']),
		'offersFreeShipping': json['offersFreeShipping'] ?? undefined,
		'freeShippingThresholdCents': json['freeShippingThresholdCents'] ?? undefined,
		'offersLocalPickup': json['offersLocalPickup'] ?? undefined,
		'localCourierEnabled': json['localCourierEnabled'] ?? undefined,
		'acceptsLayaway': json['acceptsLayaway'] ?? undefined,
		'sellerProtections': json['sellerProtections'] ?? undefined,
		'requestArrivalCondition': json['requestArrivalCondition'] ?? undefined,
		'arrivalConditionWindowHours': json['arrivalConditionWindowHours'] ?? undefined,
		'theme': json['theme'] ?? undefined,
		'updatedAt': (new Date(json['updatedAt'])),
		'storefrontId': json['storefrontId'],
		'published': json['published'],
		'publishedAt': !exists(json, 'publishedAt') ? undefined : (json['publishedAt'] === null ? null : new Date(json['publishedAt'])),
		'bio': json['bio'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'bannerImageUrl': json['bannerImageUrl'] ?? undefined,
		'bundleDiscountBps': json['bundleDiscountBps'],
		'shipFromZip': json['shipFromZip'] ?? undefined,
		'featuredListingIds': json['featuredListingIds'] ?? undefined,
		'shipFromCity': json['shipFromCity'] ?? undefined,
		'shipFromState': json['shipFromState'] ?? undefined,
		'shipFromCountry': json['shipFromCountry'] ?? undefined,
		'acceptsCustomOrders': json['acceptsCustomOrders'],
		'customDomain': json['customDomain'] ?? undefined,
		'customDomainVerifiedAt': !exists(json, 'customDomainVerifiedAt') ? undefined : (json['customDomainVerifiedAt'] === null ? null : new Date(json['customDomainVerifiedAt'])),
		'logoImageUrl': json['logoImageUrl'] ?? undefined,
		'seoTitle': json['seoTitle'] ?? undefined,
		'seoDescription': json['seoDescription'] ?? undefined,
		'autoShareHours': json['autoShareHours'] ?? undefined,
		'lastSharedAt': !exists(json, 'lastSharedAt') ? undefined : (json['lastSharedAt'] === null ? null : new Date(json['lastSharedAt'])),
		'returnName': json['returnName'] ?? undefined,
		'returnStreet1': json['returnStreet1'] ?? undefined,
		'returnStreet2': json['returnStreet2'] ?? undefined,
		'returnCity': json['returnCity'] ?? undefined,
		'returnState': json['returnState'] ?? undefined,
		'returnZip': json['returnZip'] ?? undefined,
		'returnCountry': json['returnCountry'] ?? undefined,
		'shipFromAddressId': json['shipFromAddressId'] ?? undefined,
		'returnAddressId': json['returnAddressId'] ?? undefined,
		'matchOwnPrices': json['matchOwnPrices'],
		'shippingPresetId': json['shippingPresetId'] ?? undefined,
		'returnPresetId': json['returnPresetId'] ?? undefined,
		'paymentPresetId': json['paymentPresetId'] ?? undefined,
		'sitePublishedAt': !exists(json, 'sitePublishedAt') ? undefined : (json['sitePublishedAt'] === null ? null : new Date(json['sitePublishedAt'])),
		'siteDraftUpdatedAt': !exists(json, 'siteDraftUpdatedAt') ? undefined : (json['siteDraftUpdatedAt'] === null ? null : new Date(json['siteDraftUpdatedAt'])),
		'siteEnabled': json['siteEnabled'],
		'brandingDefaults': json['brandingDefaults'],
		'tradeSitePublishedAt': !exists(json, 'tradeSitePublishedAt') ? undefined : (json['tradeSitePublishedAt'] === null ? null : new Date(json['tradeSitePublishedAt'])),
		'tradeSiteDraftUpdatedAt': !exists(json, 'tradeSiteDraftUpdatedAt') ? undefined : (json['tradeSiteDraftUpdatedAt'] === null ? null : new Date(json['tradeSiteDraftUpdatedAt'])),
		'tradeSiteEnabled': json['tradeSiteEnabled'],
		'tradeSiteGating': json['tradeSiteGating'],
		'policySummary': UpdateStorefrontSettingResponseDataPolicySummaryFromJSON(json['policySummary']),
		'policySource': UpdateStorefrontSettingResponseDataPolicySourceFromJSON(json['policySource']),
		'usesOwnPolicy': json['usesOwnPolicy'],
	};
}
export function UpdateStorefrontSettingResponseDataToJSON(value?: UpdateStorefrontSettingResponseData | null): any {
	if (value == null) return value;
	return {
		'storePolicies': UpdateStorefrontSettingResponseDataStorePoliciesToJSON(value.storePolicies),
		'offersFreeShipping': value.offersFreeShipping,
		'freeShippingThresholdCents': value.freeShippingThresholdCents,
		'offersLocalPickup': value.offersLocalPickup,
		'localCourierEnabled': value.localCourierEnabled,
		'acceptsLayaway': value.acceptsLayaway,
		'sellerProtections': value.sellerProtections,
		'requestArrivalCondition': value.requestArrivalCondition,
		'arrivalConditionWindowHours': value.arrivalConditionWindowHours,
		'theme': value.theme,
		'updatedAt': (value.updatedAt.toISOString()),
		'storefrontId': value.storefrontId,
		'published': value.published,
		'publishedAt': value.publishedAt === undefined ? undefined : (value.publishedAt === null ? null : value.publishedAt.toISOString()),
		'bio': value.bio,
		'tagline': value.tagline,
		'bannerImageUrl': value.bannerImageUrl,
		'bundleDiscountBps': value.bundleDiscountBps,
		'shipFromZip': value.shipFromZip,
		'featuredListingIds': value.featuredListingIds,
		'shipFromCity': value.shipFromCity,
		'shipFromState': value.shipFromState,
		'shipFromCountry': value.shipFromCountry,
		'acceptsCustomOrders': value.acceptsCustomOrders,
		'customDomain': value.customDomain,
		'customDomainVerifiedAt': value.customDomainVerifiedAt === undefined ? undefined : (value.customDomainVerifiedAt === null ? null : value.customDomainVerifiedAt.toISOString()),
		'logoImageUrl': value.logoImageUrl,
		'seoTitle': value.seoTitle,
		'seoDescription': value.seoDescription,
		'autoShareHours': value.autoShareHours,
		'lastSharedAt': value.lastSharedAt === undefined ? undefined : (value.lastSharedAt === null ? null : value.lastSharedAt.toISOString()),
		'returnName': value.returnName,
		'returnStreet1': value.returnStreet1,
		'returnStreet2': value.returnStreet2,
		'returnCity': value.returnCity,
		'returnState': value.returnState,
		'returnZip': value.returnZip,
		'returnCountry': value.returnCountry,
		'shipFromAddressId': value.shipFromAddressId,
		'returnAddressId': value.returnAddressId,
		'matchOwnPrices': value.matchOwnPrices,
		'shippingPresetId': value.shippingPresetId,
		'returnPresetId': value.returnPresetId,
		'paymentPresetId': value.paymentPresetId,
		'sitePublishedAt': value.sitePublishedAt === undefined ? undefined : (value.sitePublishedAt === null ? null : value.sitePublishedAt.toISOString()),
		'siteDraftUpdatedAt': value.siteDraftUpdatedAt === undefined ? undefined : (value.siteDraftUpdatedAt === null ? null : value.siteDraftUpdatedAt.toISOString()),
		'siteEnabled': value.siteEnabled,
		'brandingDefaults': value.brandingDefaults,
		'tradeSitePublishedAt': value.tradeSitePublishedAt === undefined ? undefined : (value.tradeSitePublishedAt === null ? null : value.tradeSitePublishedAt.toISOString()),
		'tradeSiteDraftUpdatedAt': value.tradeSiteDraftUpdatedAt === undefined ? undefined : (value.tradeSiteDraftUpdatedAt === null ? null : value.tradeSiteDraftUpdatedAt.toISOString()),
		'tradeSiteEnabled': value.tradeSiteEnabled,
		'tradeSiteGating': value.tradeSiteGating,
		'policySummary': UpdateStorefrontSettingResponseDataPolicySummaryToJSON(value.policySummary),
		'policySource': UpdateStorefrontSettingResponseDataPolicySourceToJSON(value.policySource),
		'usesOwnPolicy': value.usesOwnPolicy,
	};
}
