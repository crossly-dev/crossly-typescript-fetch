import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3SearchTokensItemCollection,
  ListWeb3SearchTokensItemCollectionFromJSON,
  ListWeb3SearchTokensItemCollectionFromJSONTyped,
  ListWeb3SearchTokensItemCollectionToJSON,
} from './ListWeb3SearchTokensItemCollection.ts';

export interface ListWeb3SearchTokensItem {
  chain: ListWeb3SearchTokensItemChainEnum;
  contract: string;
  tokenId: string;
  name?: string | null;
  /**
   * Our CDN copy only; null until it is rehosted.
   */
  imageUrl?: string | null;
  collection: ListWeb3SearchTokensItemCollection;
}

export enum ListWeb3SearchTokensItemChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function ListWeb3SearchTokensItemFromJSON(json: any): ListWeb3SearchTokensItem {
  return ListWeb3SearchTokensItemFromJSONTyped(json, false);
}

export function ListWeb3SearchTokensItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SearchTokensItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'collection': ListWeb3SearchTokensItemCollectionFromJSON(json['collection']),
  };
}

export function ListWeb3SearchTokensItemToJSON(value?: ListWeb3SearchTokensItem | null): any {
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
    'collection': ListWeb3SearchTokensItemCollectionToJSON(value.collection),
  };
}

