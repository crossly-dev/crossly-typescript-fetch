import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontResponseDataSocialLinks,
  GetStorefrontResponseDataSocialLinksFromJSON,
  GetStorefrontResponseDataSocialLinksFromJSONTyped,
  GetStorefrontResponseDataSocialLinksToJSON,
} from './GetStorefrontResponseDataSocialLinks.ts';
import {
  GetStorefrontResponseDataTheme,
  GetStorefrontResponseDataThemeFromJSON,
  GetStorefrontResponseDataThemeFromJSONTyped,
  GetStorefrontResponseDataThemeToJSON,
} from './GetStorefrontResponseDataTheme.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bannerImageUrl': !exists(json, 'bannerImageUrl') ? undefined : json['bannerImageUrl'],
    'logoImageUrl': !exists(json, 'logoImageUrl') ? undefined : json['logoImageUrl'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'bio': !exists(json, 'bio') ? undefined : json['bio'],
    'theme': !exists(json, 'theme') ? undefined : GetStorefrontResponseDataThemeFromJSON(json['theme']),
    'seoTitle': !exists(json, 'seoTitle') ? undefined : json['seoTitle'],
    'seoDescription': !exists(json, 'seoDescription') ? undefined : json['seoDescription'],
    'socialLinks': !exists(json, 'socialLinks') ? undefined : GetStorefrontResponseDataSocialLinksFromJSON(json['socialLinks']),
    'published': json['published'],
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
    'customDomain': !exists(json, 'customDomain') ? undefined : json['customDomain'],
    'customDomainVerifiedAt': !exists(json, 'customDomainVerifiedAt') ? undefined : json['customDomainVerifiedAt'],
  };
}

export function GetStorefrontResponseDataToJSON(value?: GetStorefrontResponseData | null): any {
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

