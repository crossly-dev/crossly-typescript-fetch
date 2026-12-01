import { exists } from '../../runtime.ts';
import { LabelUrl, LabelUrlFromJSON, LabelUrlToJSON } from '../common/LabelUrl.ts';
export interface CreateDeveloperAppResponseData {
	clientSecret?: string | null;
	clientId: string;
	storeName: string;
	id: string;
	name: string;
	createdAt: Date;
	revokedAt?: Date | null;
	description?: string | null;
	scopes: Array<string>;
	slug?: string | null;
	category?: string | null;
	payoutMethod: string;
	listedAt?: Date | null;
	verified: boolean;
	featured: boolean;
	audience: string;
	isPublic: boolean;
	verifiedAt?: Date | null;
	termsUrl?: string | null;
	tagline?: string | null;
	listingStatus: string;
	logoUrl?: string | null;
	homepageUrl?: string | null;
	revShareBps?: number | null;
	supportUrl?: string | null;
	privacyUrl?: string | null;
	secretRotatedAt?: Date | null;
	bannerUrl?: string | null;
	ownerStorefrontId?: string | null;
	needsStoreChoice: boolean;
	clientSecretPrefix: string;
	redirectUris: Array<string>;
	screenshots: Array<string>;
	supportEmail?: string | null;
	audienceOverride?: string | null;
	longDescription?: string | null;
	docsLinks: Array<LabelUrl>;
	demoVideoUrl?: string | null;
	pricingNote?: string | null;
	installUrl?: string | null;
	monetization: string;
	revShareCapCents?: number | null;
	revShareMinOrderCents?: number | null;
	payoutState: string;
}
export function CreateDeveloperAppResponseDataFromJSON(json: any): CreateDeveloperAppResponseData {
	return CreateDeveloperAppResponseDataFromJSONTyped(json, false);
}
export function CreateDeveloperAppResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppResponseData {
	if (json == null) return json;
	return {
		'clientSecret': json['clientSecret'] ?? undefined,
		'clientId': json['clientId'],
		'storeName': json['storeName'],
		'id': json['id'],
		'name': json['name'],
		'createdAt': (new Date(json['createdAt'])),
		'revokedAt': !exists(json, 'revokedAt') ? undefined : (json['revokedAt'] === null ? null : new Date(json['revokedAt'])),
		'description': json['description'] ?? undefined,
		'scopes': json['scopes'],
		'slug': json['slug'] ?? undefined,
		'category': json['category'] ?? undefined,
		'payoutMethod': json['payoutMethod'],
		'listedAt': !exists(json, 'listedAt') ? undefined : (json['listedAt'] === null ? null : new Date(json['listedAt'])),
		'verified': json['verified'],
		'featured': json['featured'],
		'audience': json['audience'],
		'isPublic': json['isPublic'],
		'verifiedAt': !exists(json, 'verifiedAt') ? undefined : (json['verifiedAt'] === null ? null : new Date(json['verifiedAt'])),
		'termsUrl': json['termsUrl'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'listingStatus': json['listingStatus'],
		'logoUrl': json['logoUrl'] ?? undefined,
		'homepageUrl': json['homepageUrl'] ?? undefined,
		'revShareBps': json['revShareBps'] ?? undefined,
		'supportUrl': json['supportUrl'] ?? undefined,
		'privacyUrl': json['privacyUrl'] ?? undefined,
		'secretRotatedAt': !exists(json, 'secretRotatedAt') ? undefined : (json['secretRotatedAt'] === null ? null : new Date(json['secretRotatedAt'])),
		'bannerUrl': json['bannerUrl'] ?? undefined,
		'ownerStorefrontId': json['ownerStorefrontId'] ?? undefined,
		'needsStoreChoice': json['needsStoreChoice'],
		'clientSecretPrefix': json['clientSecretPrefix'],
		'redirectUris': json['redirectUris'],
		'screenshots': json['screenshots'],
		'supportEmail': json['supportEmail'] ?? undefined,
		'audienceOverride': json['audienceOverride'] ?? undefined,
		'longDescription': json['longDescription'] ?? undefined,
		'docsLinks': ((json['docsLinks'] as Array<any>).map(LabelUrlFromJSON)),
		'demoVideoUrl': json['demoVideoUrl'] ?? undefined,
		'pricingNote': json['pricingNote'] ?? undefined,
		'installUrl': json['installUrl'] ?? undefined,
		'monetization': json['monetization'],
		'revShareCapCents': json['revShareCapCents'] ?? undefined,
		'revShareMinOrderCents': json['revShareMinOrderCents'] ?? undefined,
		'payoutState': json['payoutState'],
	};
}
export function CreateDeveloperAppResponseDataToJSON(value?: CreateDeveloperAppResponseData | null): any {
	if (value == null) return value;
	return {
		'clientSecret': value.clientSecret,
		'clientId': value.clientId,
		'storeName': value.storeName,
		'id': value.id,
		'name': value.name,
		'createdAt': (value.createdAt.toISOString()),
		'revokedAt': value.revokedAt === undefined ? undefined : (value.revokedAt === null ? null : value.revokedAt.toISOString()),
		'description': value.description,
		'scopes': value.scopes,
		'slug': value.slug,
		'category': value.category,
		'payoutMethod': value.payoutMethod,
		'listedAt': value.listedAt === undefined ? undefined : (value.listedAt === null ? null : value.listedAt.toISOString()),
		'verified': value.verified,
		'featured': value.featured,
		'audience': value.audience,
		'isPublic': value.isPublic,
		'verifiedAt': value.verifiedAt === undefined ? undefined : (value.verifiedAt === null ? null : value.verifiedAt.toISOString()),
		'termsUrl': value.termsUrl,
		'tagline': value.tagline,
		'listingStatus': value.listingStatus,
		'logoUrl': value.logoUrl,
		'homepageUrl': value.homepageUrl,
		'revShareBps': value.revShareBps,
		'supportUrl': value.supportUrl,
		'privacyUrl': value.privacyUrl,
		'secretRotatedAt': value.secretRotatedAt === undefined ? undefined : (value.secretRotatedAt === null ? null : value.secretRotatedAt.toISOString()),
		'bannerUrl': value.bannerUrl,
		'ownerStorefrontId': value.ownerStorefrontId,
		'needsStoreChoice': value.needsStoreChoice,
		'clientSecretPrefix': value.clientSecretPrefix,
		'redirectUris': value.redirectUris,
		'screenshots': value.screenshots,
		'supportEmail': value.supportEmail,
		'audienceOverride': value.audienceOverride,
		'longDescription': value.longDescription,
		'docsLinks': ((value.docsLinks as Array<any>).map(LabelUrlToJSON)),
		'demoVideoUrl': value.demoVideoUrl,
		'pricingNote': value.pricingNote,
		'installUrl': value.installUrl,
		'monetization': value.monetization,
		'revShareCapCents': value.revShareCapCents,
		'revShareMinOrderCents': value.revShareMinOrderCents,
		'payoutState': value.payoutState,
	};
}
