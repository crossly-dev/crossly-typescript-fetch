import { LabelUrl, LabelUrlFromJSON, LabelUrlToJSON } from '../common/LabelUrl.ts';
import { ListAppsItemCapabilities, ListAppsItemCapabilitiesFromJSON, ListAppsItemCapabilitiesToJSON } from './ListAppsItemCapabilities.ts';
export interface ListAppsItem {
	clientId: string;
	slug?: string | null;
	name: string;
	tagline?: string | null;
	/** The one-line description the consent screen shows. */
	description?: string | null;
	/** Markdown. Render it sanitized (no raw HTML). */
	longDescription?: string | null;
	category?: string | null;
	audience: ListAppsItemAudienceEnum;
	logoUrl?: string | null;
	bannerUrl?: string | null;
	screenshots: Array<string>;
	demoVideoUrl?: string | null;
	verified: boolean;
	featured: boolean;
	developerName?: string | null;
	scopes: Array<string>;
	/** "What it can access": each scope in the consent screen's own words. */
	capabilities: Array<ListAppsItemCapabilities>;
	monetization: string;
	revShareBps?: number | null;
	revShareCapCents?: number | null;
	revShareMinOrderCents?: number | null;
	/** The consent screen's revenue-share line, or null for a free app. */
	revShareSummary?: string | null;
	pricingNote?: string | null;
	homepageUrl?: string | null;
	/** Where Install sends a person: the app's install URL, else its https homepage. Null = nowhere. */
	installUrl?: string | null;
	supportEmail?: string | null;
	supportUrl?: string | null;
	privacyUrl?: string | null;
	termsUrl?: string | null;
	docsLinks: Array<LabelUrl>;
	/** Live connections (grants not revoked). */
	installCount: number;
	listedAt?: string | null;
	/** The canonical profile path, e.g. `/seller-apps/labelbot`. */
	profilePath: string;
}
export enum ListAppsItemAudienceEnum {
	Seller = 'seller',
	Both = 'both',
	Buyer = 'buyer'
}
export function ListAppsItemFromJSON(json: any): ListAppsItem {
	return ListAppsItemFromJSONTyped(json, false);
}
export function ListAppsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAppsItem {
	if (json == null) return json;
	return {
		'clientId': json['clientId'],
		'slug': json['slug'] ?? undefined,
		'name': json['name'],
		'tagline': json['tagline'] ?? undefined,
		'description': json['description'] ?? undefined,
		'longDescription': json['longDescription'] ?? undefined,
		'category': json['category'] ?? undefined,
		'audience': json['audience'],
		'logoUrl': json['logoUrl'] ?? undefined,
		'bannerUrl': json['bannerUrl'] ?? undefined,
		'screenshots': json['screenshots'],
		'demoVideoUrl': json['demoVideoUrl'] ?? undefined,
		'verified': json['verified'],
		'featured': json['featured'],
		'developerName': json['developerName'] ?? undefined,
		'scopes': json['scopes'],
		'capabilities': ((json['capabilities'] as Array<any>).map(ListAppsItemCapabilitiesFromJSON)),
		'monetization': json['monetization'],
		'revShareBps': json['revShareBps'] ?? undefined,
		'revShareCapCents': json['revShareCapCents'] ?? undefined,
		'revShareMinOrderCents': json['revShareMinOrderCents'] ?? undefined,
		'revShareSummary': json['revShareSummary'] ?? undefined,
		'pricingNote': json['pricingNote'] ?? undefined,
		'homepageUrl': json['homepageUrl'] ?? undefined,
		'installUrl': json['installUrl'] ?? undefined,
		'supportEmail': json['supportEmail'] ?? undefined,
		'supportUrl': json['supportUrl'] ?? undefined,
		'privacyUrl': json['privacyUrl'] ?? undefined,
		'termsUrl': json['termsUrl'] ?? undefined,
		'docsLinks': ((json['docsLinks'] as Array<any>).map(LabelUrlFromJSON)),
		'installCount': json['installCount'],
		'listedAt': json['listedAt'] ?? undefined,
		'profilePath': json['profilePath'],
	};
}
export function ListAppsItemToJSON(value?: ListAppsItem | null): any {
	if (value == null) return value;
	return {
		'clientId': value.clientId,
		'slug': value.slug,
		'name': value.name,
		'tagline': value.tagline,
		'description': value.description,
		'longDescription': value.longDescription,
		'category': value.category,
		'audience': value.audience,
		'logoUrl': value.logoUrl,
		'bannerUrl': value.bannerUrl,
		'screenshots': value.screenshots,
		'demoVideoUrl': value.demoVideoUrl,
		'verified': value.verified,
		'featured': value.featured,
		'developerName': value.developerName,
		'scopes': value.scopes,
		'capabilities': ((value.capabilities as Array<any>).map(ListAppsItemCapabilitiesToJSON)),
		'monetization': value.monetization,
		'revShareBps': value.revShareBps,
		'revShareCapCents': value.revShareCapCents,
		'revShareMinOrderCents': value.revShareMinOrderCents,
		'revShareSummary': value.revShareSummary,
		'pricingNote': value.pricingNote,
		'homepageUrl': value.homepageUrl,
		'installUrl': value.installUrl,
		'supportEmail': value.supportEmail,
		'supportUrl': value.supportUrl,
		'privacyUrl': value.privacyUrl,
		'termsUrl': value.termsUrl,
		'docsLinks': ((value.docsLinks as Array<any>).map(LabelUrlToJSON)),
		'installCount': value.installCount,
		'listedAt': value.listedAt,
		'profilePath': value.profilePath,
	};
}
