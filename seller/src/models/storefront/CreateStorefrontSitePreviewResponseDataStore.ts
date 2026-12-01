import { CreateStorefrontSitePreviewResponseDataStorePolicies, CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSON, CreateStorefrontSitePreviewResponseDataStorePoliciesToJSON } from './CreateStorefrontSitePreviewResponseDataStorePolicies.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'name': json['name'],
		'logoUrl': json['logoUrl'] ?? undefined,
		'bio': json['bio'],
		'socialLinks': json['socialLinks'],
		'ratingAverage': json['ratingAverage'] ?? undefined,
		'ratingCount': json['ratingCount'],
		'policies': CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSON(json['policies']),
		'freeShippingThresholdCents': json['freeShippingThresholdCents'] ?? undefined,
		'offersLocalPickup': json['offersLocalPickup'],
	};
}
export function CreateStorefrontSitePreviewResponseDataStoreToJSON(value?: CreateStorefrontSitePreviewResponseDataStore | null): any {
	if (value == null) return value;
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
