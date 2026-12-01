import { exists, mapValues } from '../../runtime.ts';
import {
  LabelUrl,
  LabelUrlFromJSON,
  LabelUrlFromJSONTyped,
  LabelUrlToJSON,
} from '../common/LabelUrl.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'installs': json['installs'],
    'lifetimeEarningsCents': json['lifetimeEarningsCents'],
    'status': json['status'],
    'storeName': !exists(json, 'storeName') ? undefined : json['storeName'],
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'homepageUrl': !exists(json, 'homepageUrl') ? undefined : json['homepageUrl'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'clientId': json['clientId'],
    'clientSecretPrefix': json['clientSecretPrefix'],
    'secretRotatedAt': !exists(json, 'secretRotatedAt') ? undefined : (json['secretRotatedAt'] === null ? null : new Date(json['secretRotatedAt'])),
    'redirectUris': json['redirectUris'],
    'scopes': json['scopes'],
    'isPublic': json['isPublic'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'screenshots': json['screenshots'],
    'supportEmail': !exists(json, 'supportEmail') ? undefined : json['supportEmail'],
    'supportUrl': !exists(json, 'supportUrl') ? undefined : json['supportUrl'],
    'privacyUrl': !exists(json, 'privacyUrl') ? undefined : json['privacyUrl'],
    'termsUrl': !exists(json, 'termsUrl') ? undefined : json['termsUrl'],
    'listingStatus': json['listingStatus'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'audience': json['audience'],
    'audienceOverride': !exists(json, 'audienceOverride') ? undefined : json['audienceOverride'],
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
    'longDescription': !exists(json, 'longDescription') ? undefined : json['longDescription'],
    'docsLinks': ((json['docsLinks'] as Array<any>).map(LabelUrlFromJSON)),
    'demoVideoUrl': !exists(json, 'demoVideoUrl') ? undefined : json['demoVideoUrl'],
    'pricingNote': !exists(json, 'pricingNote') ? undefined : json['pricingNote'],
    'installUrl': !exists(json, 'installUrl') ? undefined : json['installUrl'],
    'featured': json['featured'],
    'listedAt': !exists(json, 'listedAt') ? undefined : (json['listedAt'] === null ? null : new Date(json['listedAt'])),
    'verified': json['verified'],
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : (json['verifiedAt'] === null ? null : new Date(json['verifiedAt'])),
    'monetization': json['monetization'],
    'revShareBps': !exists(json, 'revShareBps') ? undefined : json['revShareBps'],
    'revShareCapCents': !exists(json, 'revShareCapCents') ? undefined : json['revShareCapCents'],
    'revShareMinOrderCents': !exists(json, 'revShareMinOrderCents') ? undefined : json['revShareMinOrderCents'],
    'payoutMethod': json['payoutMethod'],
    'payoutState': json['payoutState'],
    'ownerStorefrontId': !exists(json, 'ownerStorefrontId') ? undefined : json['ownerStorefrontId'],
    'needsStoreChoice': json['needsStoreChoice'],
    'createdAt': (new Date(json['createdAt'])),
    'revokedAt': !exists(json, 'revokedAt') ? undefined : (json['revokedAt'] === null ? null : new Date(json['revokedAt'])),
  };
}

export function ListDeveloperAppsItemToJSON(value?: ListDeveloperAppsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

