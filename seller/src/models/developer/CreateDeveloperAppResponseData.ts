import { exists, mapValues } from '../../runtime.ts';
import {
  LabelUrl,
  LabelUrlFromJSON,
  LabelUrlFromJSONTyped,
  LabelUrlToJSON,
} from '../common/LabelUrl.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'clientId': json['clientId'],
    'storeName': json['storeName'],
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'revokedAt': !exists(json, 'revokedAt') ? undefined : (json['revokedAt'] === null ? null : new Date(json['revokedAt'])),
    'description': !exists(json, 'description') ? undefined : json['description'],
    'scopes': json['scopes'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'payoutMethod': json['payoutMethod'],
    'listedAt': !exists(json, 'listedAt') ? undefined : (json['listedAt'] === null ? null : new Date(json['listedAt'])),
    'verified': json['verified'],
    'featured': json['featured'],
    'audience': json['audience'],
    'isPublic': json['isPublic'],
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : (json['verifiedAt'] === null ? null : new Date(json['verifiedAt'])),
    'termsUrl': !exists(json, 'termsUrl') ? undefined : json['termsUrl'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'listingStatus': json['listingStatus'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'homepageUrl': !exists(json, 'homepageUrl') ? undefined : json['homepageUrl'],
    'revShareBps': !exists(json, 'revShareBps') ? undefined : json['revShareBps'],
    'supportUrl': !exists(json, 'supportUrl') ? undefined : json['supportUrl'],
    'privacyUrl': !exists(json, 'privacyUrl') ? undefined : json['privacyUrl'],
    'secretRotatedAt': !exists(json, 'secretRotatedAt') ? undefined : (json['secretRotatedAt'] === null ? null : new Date(json['secretRotatedAt'])),
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
    'ownerStorefrontId': !exists(json, 'ownerStorefrontId') ? undefined : json['ownerStorefrontId'],
    'needsStoreChoice': json['needsStoreChoice'],
    'clientSecretPrefix': json['clientSecretPrefix'],
    'redirectUris': json['redirectUris'],
    'screenshots': json['screenshots'],
    'supportEmail': !exists(json, 'supportEmail') ? undefined : json['supportEmail'],
    'audienceOverride': !exists(json, 'audienceOverride') ? undefined : json['audienceOverride'],
    'longDescription': !exists(json, 'longDescription') ? undefined : json['longDescription'],
    'docsLinks': ((json['docsLinks'] as Array<any>).map(LabelUrlFromJSON)),
    'demoVideoUrl': !exists(json, 'demoVideoUrl') ? undefined : json['demoVideoUrl'],
    'pricingNote': !exists(json, 'pricingNote') ? undefined : json['pricingNote'],
    'installUrl': !exists(json, 'installUrl') ? undefined : json['installUrl'],
    'monetization': json['monetization'],
    'revShareCapCents': !exists(json, 'revShareCapCents') ? undefined : json['revShareCapCents'],
    'revShareMinOrderCents': !exists(json, 'revShareMinOrderCents') ? undefined : json['revShareMinOrderCents'],
    'payoutState': json['payoutState'],
  };
}

export function CreateDeveloperAppResponseDataToJSON(value?: CreateDeveloperAppResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

