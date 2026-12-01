import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3FeaturedResponseBanners {
  /**
   * Set when an admin chose it; absent on the hot-collections fallback.
   */
  featuredId?: string | null;
  headline?: string | null;
  subline?: string | null;
  chain: string;
  contract: string;
  /**
   * Readable URL segment (migration 0382); null for a nameless collection.
   */
  slug?: string | null;
  name?: string | null;
  imageUrl?: string | null;
  bannerUrl?: string | null;
  /**
   * Our first-paint webps (migration 0385); null until the image is rehosted.
   */
  imageThumbUrl?: string | null;
  bannerThumbUrl?: string | null;
  verified: boolean;
  totalSupply?: string | null;
  category?: string | null;
  floorWei?: string | null;
  listed: number;
  volumeWei: string;
  sales: number;
  favorites: number;
}

export function GetWeb3FeaturedResponseBannersFromJSON(json: any): GetWeb3FeaturedResponseBanners {
  return GetWeb3FeaturedResponseBannersFromJSONTyped(json, false);
}

export function GetWeb3FeaturedResponseBannersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3FeaturedResponseBanners {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'featuredId': !exists(json, 'featuredId') ? undefined : json['featuredId'],
    'headline': !exists(json, 'headline') ? undefined : json['headline'],
    'subline': !exists(json, 'subline') ? undefined : json['subline'],
    'chain': json['chain'],
    'contract': json['contract'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
    'imageThumbUrl': !exists(json, 'imageThumbUrl') ? undefined : json['imageThumbUrl'],
    'bannerThumbUrl': !exists(json, 'bannerThumbUrl') ? undefined : json['bannerThumbUrl'],
    'verified': json['verified'],
    'totalSupply': !exists(json, 'totalSupply') ? undefined : json['totalSupply'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'floorWei': !exists(json, 'floorWei') ? undefined : json['floorWei'],
    'listed': json['listed'],
    'volumeWei': json['volumeWei'],
    'sales': json['sales'],
    'favorites': json['favorites'],
  };
}

export function GetWeb3FeaturedResponseBannersToJSON(value?: GetWeb3FeaturedResponseBanners | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'featuredId': value.featuredId,
    'headline': value.headline,
    'subline': value.subline,
    'chain': value.chain,
    'contract': value.contract,
    'slug': value.slug,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'bannerUrl': value.bannerUrl,
    'imageThumbUrl': value.imageThumbUrl,
    'bannerThumbUrl': value.bannerThumbUrl,
    'verified': value.verified,
    'totalSupply': value.totalSupply,
    'category': value.category,
    'floorWei': value.floorWei,
    'listed': value.listed,
    'volumeWei': value.volumeWei,
    'sales': value.sales,
    'favorites': value.favorites,
  };
}

