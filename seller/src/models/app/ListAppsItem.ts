import { exists, mapValues } from '../../runtime.ts';
import {
  LabelUrl,
  LabelUrlFromJSON,
  LabelUrlFromJSONTyped,
  LabelUrlToJSON,
} from '../common/LabelUrl.ts';
import {
  ListAppsItemCapabilities,
  ListAppsItemCapabilitiesFromJSON,
  ListAppsItemCapabilitiesFromJSONTyped,
  ListAppsItemCapabilitiesToJSON,
} from './ListAppsItemCapabilities.ts';

export interface ListAppsItem {
  clientId: string;
  slug?: string | null;
  name: string;
  tagline?: string | null;
  /**
   * The one-line description the consent screen shows.
   */
  description?: string | null;
  /**
   * Markdown. Render it sanitized (no raw HTML).
   */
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
  /**
   * "What it can access": each scope in the consent screen's own words.
   */
  capabilities: Array<ListAppsItemCapabilities>;
  monetization: string;
  revShareBps?: number | null;
  revShareCapCents?: number | null;
  revShareMinOrderCents?: number | null;
  /**
   * The consent screen's revenue-share line, or null for a free app.
   */
  revShareSummary?: string | null;
  pricingNote?: string | null;
  homepageUrl?: string | null;
  /**
   * Where Install sends a person: the app's install URL, else its https homepage. Null = nowhere.
   */
  installUrl?: string | null;
  supportEmail?: string | null;
  supportUrl?: string | null;
  privacyUrl?: string | null;
  termsUrl?: string | null;
  docsLinks: Array<LabelUrl>;
  /**
   * Live connections (grants not revoked).
   */
  installCount: number;
  listedAt?: string | null;
  /**
   * The canonical profile path, e.g. `/seller-apps/labelbot`.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clientId': json['clientId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'name': json['name'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'longDescription': !exists(json, 'longDescription') ? undefined : json['longDescription'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'audience': json['audience'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
    'screenshots': json['screenshots'],
    'demoVideoUrl': !exists(json, 'demoVideoUrl') ? undefined : json['demoVideoUrl'],
    'verified': json['verified'],
    'featured': json['featured'],
    'developerName': !exists(json, 'developerName') ? undefined : json['developerName'],
    'scopes': json['scopes'],
    'capabilities': ((json['capabilities'] as Array<any>).map(ListAppsItemCapabilitiesFromJSON)),
    'monetization': json['monetization'],
    'revShareBps': !exists(json, 'revShareBps') ? undefined : json['revShareBps'],
    'revShareCapCents': !exists(json, 'revShareCapCents') ? undefined : json['revShareCapCents'],
    'revShareMinOrderCents': !exists(json, 'revShareMinOrderCents') ? undefined : json['revShareMinOrderCents'],
    'revShareSummary': !exists(json, 'revShareSummary') ? undefined : json['revShareSummary'],
    'pricingNote': !exists(json, 'pricingNote') ? undefined : json['pricingNote'],
    'homepageUrl': !exists(json, 'homepageUrl') ? undefined : json['homepageUrl'],
    'installUrl': !exists(json, 'installUrl') ? undefined : json['installUrl'],
    'supportEmail': !exists(json, 'supportEmail') ? undefined : json['supportEmail'],
    'supportUrl': !exists(json, 'supportUrl') ? undefined : json['supportUrl'],
    'privacyUrl': !exists(json, 'privacyUrl') ? undefined : json['privacyUrl'],
    'termsUrl': !exists(json, 'termsUrl') ? undefined : json['termsUrl'],
    'docsLinks': ((json['docsLinks'] as Array<any>).map(LabelUrlFromJSON)),
    'installCount': json['installCount'],
    'listedAt': !exists(json, 'listedAt') ? undefined : json['listedAt'],
    'profilePath': json['profilePath'],
  };
}

export function ListAppsItemToJSON(value?: ListAppsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

