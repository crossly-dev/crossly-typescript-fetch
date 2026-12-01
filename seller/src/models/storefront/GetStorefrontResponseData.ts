import { exists } from '../../runtime.ts';
import { GetStorefrontResponseDataSocialLinks, GetStorefrontResponseDataSocialLinksFromJSON, GetStorefrontResponseDataSocialLinksToJSON } from './GetStorefrontResponseDataSocialLinks.ts';
import { GetStorefrontResponseDataTheme, GetStorefrontResponseDataThemeFromJSON, GetStorefrontResponseDataThemeToJSON } from './GetStorefrontResponseDataTheme.ts';
export interface GetStorefrontResponseData {
	bannerImageUrl?: string | null;
	logoImageUrl?: string | null;
	tagline?: string | null;
	bio?: string | null;
	theme?: GetStorefrontResponseDataTheme | null;
	seoTitle?: string | null;
	seoDescription?: string | null;
	socialLinks?: GetStorefrontResponseDataSocialLinks | null;
	published: boolean;
	publishedAt?: string | null;
	customDomain?: string | null;
	customDomainVerifiedAt?: string | null;
}
export function GetStorefrontResponseDataFromJSON(json: any): GetStorefrontResponseData {
	return GetStorefrontResponseDataFromJSONTyped(json, false);
}
export function GetStorefrontResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontResponseData {
	if (json == null) return json;
	return {
		'bannerImageUrl': json['bannerImageUrl'] ?? undefined,
		'logoImageUrl': json['logoImageUrl'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'bio': json['bio'] ?? undefined,
		'theme': !exists(json, 'theme') ? undefined : GetStorefrontResponseDataThemeFromJSON(json['theme']),
		'seoTitle': json['seoTitle'] ?? undefined,
		'seoDescription': json['seoDescription'] ?? undefined,
		'socialLinks': !exists(json, 'socialLinks') ? undefined : GetStorefrontResponseDataSocialLinksFromJSON(json['socialLinks']),
		'published': json['published'],
		'publishedAt': json['publishedAt'] ?? undefined,
		'customDomain': json['customDomain'] ?? undefined,
		'customDomainVerifiedAt': json['customDomainVerifiedAt'] ?? undefined,
	};
}
export function GetStorefrontResponseDataToJSON(value?: GetStorefrontResponseData | null): any {
	if (value == null) return value;
	return {
		'bannerImageUrl': value.bannerImageUrl,
		'logoImageUrl': value.logoImageUrl,
		'tagline': value.tagline,
		'bio': value.bio,
		'theme': GetStorefrontResponseDataThemeToJSON(value.theme),
		'seoTitle': value.seoTitle,
		'seoDescription': value.seoDescription,
		'socialLinks': GetStorefrontResponseDataSocialLinksToJSON(value.socialLinks),
		'published': value.published,
		'publishedAt': value.publishedAt,
		'customDomain': value.customDomain,
		'customDomainVerifiedAt': value.customDomainVerifiedAt,
	};
}
