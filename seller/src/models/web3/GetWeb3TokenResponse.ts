import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3TokenResponseCollection,
  GetWeb3TokenResponseCollectionFromJSON,
  GetWeb3TokenResponseCollectionFromJSONTyped,
  GetWeb3TokenResponseCollectionToJSON,
} from './GetWeb3TokenResponseCollection.ts';
import {
  GetWeb3TokenResponseElsewhere,
  GetWeb3TokenResponseElsewhereFromJSON,
  GetWeb3TokenResponseElsewhereFromJSONTyped,
  GetWeb3TokenResponseElsewhereToJSON,
} from './GetWeb3TokenResponseElsewhere.ts';
import {
  GetWeb3TokenResponseTraits,
  GetWeb3TokenResponseTraitsFromJSON,
  GetWeb3TokenResponseTraitsFromJSONTyped,
  GetWeb3TokenResponseTraitsToJSON,
} from './GetWeb3TokenResponseTraits.ts';
import {
  ListWeb3ActivityItem,
  ListWeb3ActivityItemFromJSON,
  ListWeb3ActivityItemFromJSONTyped,
  ListWeb3ActivityItemToJSON,
} from './ListWeb3ActivityItem.ts';
import {
  ListWeb3ListingsItem,
  ListWeb3ListingsItemFromJSON,
  ListWeb3ListingsItemFromJSONTyped,
  ListWeb3ListingsItemToJSON,
} from './ListWeb3ListingsItem.ts';

export interface GetWeb3TokenResponse {
  chain: GetWeb3TokenResponseChainEnum;
  contract: string;
  tokenId: string;
  name?: string | null;
  imageUrl?: string | null;
  thumbUrl?: string | null;
  animationUrl?: string | null;
  standard?: GetWeb3TokenResponseStandardEnum;
  traits: Array<GetWeb3TokenResponseTraits>;
  /**
   * 1 is the rarest; null until the collection is indexed (services/web3/token-index.ts).
   */
  rarityRank?: number | null;
  totalSupply?: number | null;
  collection: GetWeb3TokenResponseCollection;
  owner?: string | null;
  listings: Array<ListWeb3ListingsItem>;
  offers: Array<ListWeb3ListingsItem>;
  activity: Array<ListWeb3ActivityItem>;
  favorites: number;
  /**
   * The same token listed by its owner on other marketplaces (links out; not buyable here).
   */
  elsewhere: Array<GetWeb3TokenResponseElsewhere>;
}

export enum GetWeb3TokenResponseChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}/**
*/
export enum GetWeb3TokenResponseStandardEnum {
  Erc721 = 'erc721',
  Erc1155 = 'erc1155',
  Metaplex = 'metaplex',
  MetaplexProgrammable = 'metaplex_programmable',
  MetaplexCore = 'metaplex_core',
  Compressed = 'compressed'
}

export function GetWeb3TokenResponseFromJSON(json: any): GetWeb3TokenResponse {
  return GetWeb3TokenResponseFromJSONTyped(json, false);
}

export function GetWeb3TokenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3TokenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'animationUrl': !exists(json, 'animationUrl') ? undefined : json['animationUrl'],
    'standard': !exists(json, 'standard') ? undefined : json['standard'],
    'traits': ((json['traits'] as Array<any>).map(GetWeb3TokenResponseTraitsFromJSON)),
    'rarityRank': !exists(json, 'rarityRank') ? undefined : json['rarityRank'],
    'totalSupply': !exists(json, 'totalSupply') ? undefined : json['totalSupply'],
    'collection': GetWeb3TokenResponseCollectionFromJSON(json['collection']),
    'owner': !exists(json, 'owner') ? undefined : json['owner'],
    'listings': ((json['listings'] as Array<any>).map(ListWeb3ListingsItemFromJSON)),
    'offers': ((json['offers'] as Array<any>).map(ListWeb3ListingsItemFromJSON)),
    'activity': ((json['activity'] as Array<any>).map(ListWeb3ActivityItemFromJSON)),
    'favorites': json['favorites'],
    'elsewhere': ((json['elsewhere'] as Array<any>).map(GetWeb3TokenResponseElsewhereFromJSON)),
  };
}

export function GetWeb3TokenResponseToJSON(value?: GetWeb3TokenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'thumbUrl': value.thumbUrl,
    'animationUrl': value.animationUrl,
    'standard': value.standard,
    'traits': ((value.traits as Array<any>).map(GetWeb3TokenResponseTraitsToJSON)),
    'rarityRank': value.rarityRank,
    'totalSupply': value.totalSupply,
    'collection': GetWeb3TokenResponseCollectionToJSON(value.collection),
    'owner': value.owner,
    'listings': ((value.listings as Array<any>).map(ListWeb3ListingsItemToJSON)),
    'offers': ((value.offers as Array<any>).map(ListWeb3ListingsItemToJSON)),
    'activity': ((value.activity as Array<any>).map(ListWeb3ActivityItemToJSON)),
    'favorites': value.favorites,
    'elsewhere': ((value.elsewhere as Array<any>).map(GetWeb3TokenResponseElsewhereToJSON)),
  };
}

