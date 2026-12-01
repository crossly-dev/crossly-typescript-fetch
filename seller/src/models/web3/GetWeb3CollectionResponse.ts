import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CollectionResponseCollection,
  GetWeb3CollectionResponseCollectionFromJSON,
  GetWeb3CollectionResponseCollectionFromJSONTyped,
  GetWeb3CollectionResponseCollectionToJSON,
} from './GetWeb3CollectionResponseCollection.ts';
import {
  GetWeb3CollectionResponseStats,
  GetWeb3CollectionResponseStatsFromJSON,
  GetWeb3CollectionResponseStatsFromJSONTyped,
  GetWeb3CollectionResponseStatsToJSON,
} from './GetWeb3CollectionResponseStats.ts';

export interface GetWeb3CollectionResponse {
  chain: GetWeb3CollectionResponseChainEnum;
  contract: string;
  collection?: GetWeb3CollectionResponseCollection | null;
  stats: GetWeb3CollectionResponseStats;
}

export enum GetWeb3CollectionResponseChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function GetWeb3CollectionResponseFromJSON(json: any): GetWeb3CollectionResponse {
  return GetWeb3CollectionResponseFromJSONTyped(json, false);
}

export function GetWeb3CollectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'collection': !exists(json, 'collection') ? undefined : GetWeb3CollectionResponseCollectionFromJSON(json['collection']),
    'stats': GetWeb3CollectionResponseStatsFromJSON(json['stats']),
  };
}

export function GetWeb3CollectionResponseToJSON(value?: GetWeb3CollectionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'collection': GetWeb3CollectionResponseCollectionToJSON(value.collection),
    'stats': GetWeb3CollectionResponseStatsToJSON(value.stats),
  };
}

