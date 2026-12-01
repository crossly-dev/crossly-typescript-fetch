import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontResponseDataSocialLinks,
  GetStorefrontResponseDataSocialLinksFromJSON,
  GetStorefrontResponseDataSocialLinksFromJSONTyped,
  GetStorefrontResponseDataSocialLinksToJSON,
} from './GetStorefrontResponseDataSocialLinks.ts';
import {
  UpdateStorefrontRequestTheme,
  UpdateStorefrontRequestThemeFromJSON,
  UpdateStorefrontRequestThemeFromJSONTyped,
  UpdateStorefrontRequestThemeToJSON,
} from './UpdateStorefrontRequestTheme.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bannerImageUrl': !exists(json, 'bannerImageUrl') ? undefined : json['bannerImageUrl'],
    'logoImageUrl': !exists(json, 'logoImageUrl') ? undefined : json['logoImageUrl'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'bio': !exists(json, 'bio') ? undefined : json['bio'],
    'theme': !exists(json, 'theme') ? undefined : UpdateStorefrontRequestThemeFromJSON(json['theme']),
    'seoTitle': !exists(json, 'seoTitle') ? undefined : json['seoTitle'],
    'seoDescription': !exists(json, 'seoDescription') ? undefined : json['seoDescription'],
    'socialLinks': !exists(json, 'socialLinks') ? undefined : GetStorefrontResponseDataSocialLinksFromJSON(json['socialLinks']),
    'published': !exists(json, 'published') ? undefined : json['published'],
  };
}

export function UpdateStorefrontRequestToJSON(value?: UpdateStorefrontRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

