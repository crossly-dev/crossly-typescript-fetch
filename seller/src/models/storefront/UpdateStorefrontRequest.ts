import { exists } from '../../runtime.ts';
import { GetStorefrontResponseDataSocialLinks, GetStorefrontResponseDataSocialLinksFromJSON, GetStorefrontResponseDataSocialLinksToJSON } from './GetStorefrontResponseDataSocialLinks.ts';
import { UpdateStorefrontRequestTheme, UpdateStorefrontRequestThemeFromJSON, UpdateStorefrontRequestThemeToJSON } from './UpdateStorefrontRequestTheme.ts';
export interface UpdateStorefrontRequest {
	bannerImageUrl?: string | null;
	logoImageUrl?: string | null;
	tagline?: string | null;
	bio?: string | null;
	theme?: UpdateStorefrontRequestTheme | null;
	seoTitle?: string | null;
	seoDescription?: string | null;
	socialLinks?: GetStorefrontResponseDataSocialLinks | null;
	published?: boolean;
}
export function UpdateStorefrontRequestFromJSON(json: any): UpdateStorefrontRequest {
	return UpdateStorefrontRequestFromJSONTyped(json, false);
}
export function UpdateStorefrontRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontRequest {
	if (json == null) return json;
	return {
		'bannerImageUrl': json['bannerImageUrl'] ?? undefined,
		'logoImageUrl': json['logoImageUrl'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'bio': json['bio'] ?? undefined,
		'theme': !exists(json, 'theme') ? undefined : UpdateStorefrontRequestThemeFromJSON(json['theme']),
		'seoTitle': json['seoTitle'] ?? undefined,
		'seoDescription': json['seoDescription'] ?? undefined,
		'socialLinks': !exists(json, 'socialLinks') ? undefined : GetStorefrontResponseDataSocialLinksFromJSON(json['socialLinks']),
		'published': json['published'] ?? undefined,
	};
}
export function UpdateStorefrontRequestToJSON(value?: UpdateStorefrontRequest | null): any {
	if (value == null) return value;
	return {
		'bannerImageUrl': value.bannerImageUrl,
		'logoImageUrl': value.logoImageUrl,
		'tagline': value.tagline,
		'bio': value.bio,
		'theme': UpdateStorefrontRequestThemeToJSON(value.theme),
		'seoTitle': value.seoTitle,
		'seoDescription': value.seoDescription,
		'socialLinks': GetStorefrontResponseDataSocialLinksToJSON(value.socialLinks),
		'published': value.published,
	};
}
