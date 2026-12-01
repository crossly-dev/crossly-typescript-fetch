import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3BrowseCollectionsItem {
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

export function ListWeb3BrowseCollectionsItemFromJSON(json: any): ListWeb3BrowseCollectionsItem {
  return ListWeb3BrowseCollectionsItemFromJSONTyped(json, false);
}

export function ListWeb3BrowseCollectionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3BrowseCollectionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function ListWeb3BrowseCollectionsItemToJSON(value?: ListWeb3BrowseCollectionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

