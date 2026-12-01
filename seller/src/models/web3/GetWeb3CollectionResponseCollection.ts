import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionResponseCollection {
  symbol?: string | null;
  name?: string | null;
  description?: string | null;
  slug?: string | null;
  category?: string | null;
  imageUrl?: string | null;
  verified: boolean;
  hiddenAt?: Date | null;
  discord?: string | null;
  refreshedAt: Date;
  externalUrl?: string | null;
  chain: string;
  contract: string;
  tokenType?: string | null;
  totalSupply?: string | null;
  featuredRank?: number | null;
  firstSeenAt: Date;
  bannerUrl?: string | null;
  twitter?: string | null;
  deployedBlock?: number | null;
  collectors: number;
  indexedAt?: Date | null;
  indexedCount?: number | null;
  imageSource?: string | null;
  bannerSource?: string | null;
  imageThumbUrl?: string | null;
  bannerThumbUrl?: string | null;
  rehostCheckedAt?: Date | null;
  hiddenReason?: string | null;
  hiddenCategory?: string | null;
}

export function GetWeb3CollectionResponseCollectionFromJSON(json: any): GetWeb3CollectionResponseCollection {
  return GetWeb3CollectionResponseCollectionFromJSONTyped(json, false);
}

export function GetWeb3CollectionResponseCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionResponseCollection {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'symbol': !exists(json, 'symbol') ? undefined : json['symbol'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'verified': json['verified'],
    'hiddenAt': !exists(json, 'hiddenAt') ? undefined : (json['hiddenAt'] === null ? null : new Date(json['hiddenAt'])),
    'discord': !exists(json, 'discord') ? undefined : json['discord'],
    'refreshedAt': (new Date(json['refreshedAt'])),
    'externalUrl': !exists(json, 'externalUrl') ? undefined : json['externalUrl'],
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenType': !exists(json, 'tokenType') ? undefined : json['tokenType'],
    'totalSupply': !exists(json, 'totalSupply') ? undefined : json['totalSupply'],
    'featuredRank': !exists(json, 'featuredRank') ? undefined : json['featuredRank'],
    'firstSeenAt': (new Date(json['firstSeenAt'])),
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
    'twitter': !exists(json, 'twitter') ? undefined : json['twitter'],
    'deployedBlock': !exists(json, 'deployedBlock') ? undefined : json['deployedBlock'],
    'collectors': json['collectors'],
    'indexedAt': !exists(json, 'indexedAt') ? undefined : (json['indexedAt'] === null ? null : new Date(json['indexedAt'])),
    'indexedCount': !exists(json, 'indexedCount') ? undefined : json['indexedCount'],
    'imageSource': !exists(json, 'imageSource') ? undefined : json['imageSource'],
    'bannerSource': !exists(json, 'bannerSource') ? undefined : json['bannerSource'],
    'imageThumbUrl': !exists(json, 'imageThumbUrl') ? undefined : json['imageThumbUrl'],
    'bannerThumbUrl': !exists(json, 'bannerThumbUrl') ? undefined : json['bannerThumbUrl'],
    'rehostCheckedAt': !exists(json, 'rehostCheckedAt') ? undefined : (json['rehostCheckedAt'] === null ? null : new Date(json['rehostCheckedAt'])),
    'hiddenReason': !exists(json, 'hiddenReason') ? undefined : json['hiddenReason'],
    'hiddenCategory': !exists(json, 'hiddenCategory') ? undefined : json['hiddenCategory'],
  };
}

export function GetWeb3CollectionResponseCollectionToJSON(value?: GetWeb3CollectionResponseCollection | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'symbol': value.symbol,
    'name': value.name,
    'description': value.description,
    'slug': value.slug,
    'category': value.category,
    'imageUrl': value.imageUrl,
    'verified': value.verified,
    'hiddenAt': value.hiddenAt === undefined ? undefined : (value.hiddenAt === null ? null : value.hiddenAt.toISOString()),
    'discord': value.discord,
    'refreshedAt': (value.refreshedAt.toISOString()),
    'externalUrl': value.externalUrl,
    'chain': value.chain,
    'contract': value.contract,
    'tokenType': value.tokenType,
    'totalSupply': value.totalSupply,
    'featuredRank': value.featuredRank,
    'firstSeenAt': (value.firstSeenAt.toISOString()),
    'bannerUrl': value.bannerUrl,
    'twitter': value.twitter,
    'deployedBlock': value.deployedBlock,
    'collectors': value.collectors,
    'indexedAt': value.indexedAt === undefined ? undefined : (value.indexedAt === null ? null : value.indexedAt.toISOString()),
    'indexedCount': value.indexedCount,
    'imageSource': value.imageSource,
    'bannerSource': value.bannerSource,
    'imageThumbUrl': value.imageThumbUrl,
    'bannerThumbUrl': value.bannerThumbUrl,
    'rehostCheckedAt': value.rehostCheckedAt === undefined ? undefined : (value.rehostCheckedAt === null ? null : value.rehostCheckedAt.toISOString()),
    'hiddenReason': value.hiddenReason,
    'hiddenCategory': value.hiddenCategory,
  };
}

