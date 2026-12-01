import { exists } from '../../runtime.ts';
import { LabelUrl, LabelUrlFromJSON, LabelUrlToJSON } from '../common/LabelUrl.ts';
export interface ListDeveloperAppsItem {
	installs: number;
	lifetimeEarningsCents: number;
	status: ListDeveloperAppsItemStatusEnum;
	storeName?: string | null;
	id: string;
	name: string;
	description?: string | null;
	homepageUrl?: string | null;
	logoUrl?: string | null;
	clientId: string;
	clientSecretPrefix: string;
	secretRotatedAt?: Date | null;
	redirectUris: Array<string>;
	scopes: Array<string>;
	isPublic: boolean;
	tagline?: string | null;
	category?: string | null;
	screenshots: Array<string>;
	supportEmail?: string | null;
	supportUrl?: string | null;
	privacyUrl?: string | null;
	termsUrl?: string | null;
	listingStatus: string;
	slug?: string | null;
	audience: string;
	audienceOverride?: string | null;
	bannerUrl?: string | null;
	longDescription?: string | null;
	docsLinks: Array<LabelUrl>;
	demoVideoUrl?: string | null;
	pricingNote?: string | null;
	installUrl?: string | null;
	featured: boolean;
	listedAt?: Date | null;
	verified: boolean;
	verifiedAt?: Date | null;
	monetization: string;
	revShareBps?: number | null;
	revShareCapCents?: number | null;
	revShareMinOrderCents?: number | null;
	payoutMethod: string;
	payoutState: string;
	ownerStorefrontId?: string | null;
	needsStoreChoice: boolean;
	createdAt: Date;
	revokedAt?: Date | null;
}
export enum ListDeveloperAppsItemStatusEnum {
	Live = 'live',
	Listed = 'listed',
	InReview = 'in_review',
	Revoked = 'revoked',
	NeedsStore = 'needs_store'
}
export function ListDeveloperAppsItemFromJSON(json: any): ListDeveloperAppsItem {
	return ListDeveloperAppsItemFromJSONTyped(json, false);
}
export function ListDeveloperAppsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeveloperAppsItem {
	if (json == null) return json;
	return {
		'installs': json['installs'],
		'lifetimeEarningsCents': json['lifetimeEarningsCents'],
		'status': json['status'],
		'storeName': json['storeName'] ?? undefined,
		'id': json['id'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'homepageUrl': json['homepageUrl'] ?? undefined,
		'logoUrl': json['logoUrl'] ?? undefined,
		'clientId': json['clientId'],
		'clientSecretPrefix': json['clientSecretPrefix'],
		'secretRotatedAt': !exists(json, 'secretRotatedAt') ? undefined : (json['secretRotatedAt'] === null ? null : new Date(json['secretRotatedAt'])),
		'redirectUris': json['redirectUris'],
		'scopes': json['scopes'],
		'isPublic': json['isPublic'],
		'tagline': json['tagline'] ?? undefined,
		'category': json['category'] ?? undefined,
		'screenshots': json['screenshots'],
		'supportEmail': json['supportEmail'] ?? undefined,
		'supportUrl': json['supportUrl'] ?? undefined,
		'privacyUrl': json['privacyUrl'] ?? undefined,
		'termsUrl': json['termsUrl'] ?? undefined,
		'listingStatus': json['listingStatus'],
		'slug': json['slug'] ?? undefined,
		'audience': json['audience'],
		'audienceOverride': json['audienceOverride'] ?? undefined,
		'bannerUrl': json['bannerUrl'] ?? undefined,
		'longDescription': json['longDescription'] ?? undefined,
		'docsLinks': ((json['docsLinks'] as Array<any>).map(LabelUrlFromJSON)),
		'demoVideoUrl': json['demoVideoUrl'] ?? undefined,
		'pricingNote': json['pricingNote'] ?? undefined,
		'installUrl': json['installUrl'] ?? undefined,
		'featured': json['featured'],
		'listedAt': !exists(json, 'listedAt') ? undefined : (json['listedAt'] === null ? null : new Date(json['listedAt'])),
		'verified': json['verified'],
		'verifiedAt': !exists(json, 'verifiedAt') ? undefined : (json['verifiedAt'] === null ? null : new Date(json['verifiedAt'])),
		'monetization': json['monetization'],
		'revShareBps': json['revShareBps'] ?? undefined,
		'revShareCapCents': json['revShareCapCents'] ?? undefined,
		'revShareMinOrderCents': json['revShareMinOrderCents'] ?? undefined,
		'payoutMethod': json['payoutMethod'],
		'payoutState': json['payoutState'],
		'ownerStorefrontId': json['ownerStorefrontId'] ?? undefined,
		'needsStoreChoice': json['needsStoreChoice'],
		'createdAt': (new Date(json['createdAt'])),
		'revokedAt': !exists(json, 'revokedAt') ? undefined : (json['revokedAt'] === null ? null : new Date(json['revokedAt'])),
	};
}
export function ListDeveloperAppsItemToJSON(value?: ListDeveloperAppsItem | null): any {
	if (value == null) return value;
	return {
		'installs': value.installs,
		'lifetimeEarningsCents': value.lifetimeEarningsCents,
		'status': value.status,
		'storeName': value.storeName,
		'id': value.id,
		'name': value.name,
		'description': value.description,
		'homepageUrl': value.homepageUrl,
		'logoUrl': value.logoUrl,
		'clientId': value.clientId,
		'clientSecretPrefix': value.clientSecretPrefix,
		'secretRotatedAt': value.secretRotatedAt === undefined ? undefined : (value.secretRotatedAt === null ? null : value.secretRotatedAt.toISOString()),
		'redirectUris': value.redirectUris,
		'scopes': value.scopes,
		'isPublic': value.isPublic,
		'tagline': value.tagline,
		'category': value.category,
		'screenshots': value.screenshots,
		'supportEmail': value.supportEmail,
		'supportUrl': value.supportUrl,
		'privacyUrl': value.privacyUrl,
		'termsUrl': value.termsUrl,
		'listingStatus': value.listingStatus,
		'slug': value.slug,
		'audience': value.audience,
		'audienceOverride': value.audienceOverride,
		'bannerUrl': value.bannerUrl,
		'longDescription': value.longDescription,
		'docsLinks': ((value.docsLinks as Array<any>).map(LabelUrlToJSON)),
		'demoVideoUrl': value.demoVideoUrl,
		'pricingNote': value.pricingNote,
		'installUrl': value.installUrl,
		'featured': value.featured,
		'listedAt': value.listedAt === undefined ? undefined : (value.listedAt === null ? null : value.listedAt.toISOString()),
		'verified': value.verified,
		'verifiedAt': value.verifiedAt === undefined ? undefined : (value.verifiedAt === null ? null : value.verifiedAt.toISOString()),
		'monetization': value.monetization,
		'revShareBps': value.revShareBps,
		'revShareCapCents': value.revShareCapCents,
		'revShareMinOrderCents': value.revShareMinOrderCents,
		'payoutMethod': value.payoutMethod,
		'payoutState': value.payoutState,
		'ownerStorefrontId': value.ownerStorefrontId,
		'needsStoreChoice': value.needsStoreChoice,
		'createdAt': (value.createdAt.toISOString()),
		'revokedAt': value.revokedAt === undefined ? undefined : (value.revokedAt === null ? null : value.revokedAt.toISOString()),
	};
}
