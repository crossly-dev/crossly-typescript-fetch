import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontSitePreviewResponseDataStorePolicies,
  CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSON,
  CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSONTyped,
  CreateStorefrontSitePreviewResponseDataStorePoliciesToJSON,
} from './CreateStorefrontSitePreviewResponseDataStorePolicies.ts';

export interface CreateStorefrontSitePreviewResponseDataStore {
  id: string;
  slug: string;
  name: string;
  logoUrl?: string | null;
  bio: string;
  socialLinks: { [key: string]: any; };
  ratingAverage?: number | null;
  ratingCount: number;
  policies: CreateStorefrontSitePreviewResponseDataStorePolicies;
  freeShippingThresholdCents?: number | null;
  offersLocalPickup: boolean;
}

export function CreateStorefrontSitePreviewResponseDataStoreFromJSON(json: any): CreateStorefrontSitePreviewResponseDataStore {
  return CreateStorefrontSitePreviewResponseDataStoreFromJSONTyped(json, false);
}

export function CreateStorefrontSitePreviewResponseDataStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'name': json['name'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'bio': json['bio'],
    'socialLinks': json['socialLinks'],
    'ratingAverage': !exists(json, 'ratingAverage') ? undefined : json['ratingAverage'],
    'ratingCount': json['ratingCount'],
    'policies': CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSON(json['policies']),
    'freeShippingThresholdCents': !exists(json, 'freeShippingThresholdCents') ? undefined : json['freeShippingThresholdCents'],
    'offersLocalPickup': json['offersLocalPickup'],
  };
}

export function CreateStorefrontSitePreviewResponseDataStoreToJSON(value?: CreateStorefrontSitePreviewResponseDataStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'name': value.name,
    'logoUrl': value.logoUrl,
    'bio': value.bio,
    'socialLinks': value.socialLinks,
    'ratingAverage': value.ratingAverage,
    'ratingCount': value.ratingCount,
    'policies': CreateStorefrontSitePreviewResponseDataStorePoliciesToJSON(value.policies),
    'freeShippingThresholdCents': value.freeShippingThresholdCents,
    'offersLocalPickup': value.offersLocalPickup,
  };
}

