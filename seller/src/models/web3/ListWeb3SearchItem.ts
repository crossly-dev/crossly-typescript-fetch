import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3SearchItem {
  chain: ListWeb3SearchItemChainEnum;
  contract: string;
  name?: string | null;
  imageUrl?: string | null;
}

export enum ListWeb3SearchItemChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function ListWeb3SearchItemFromJSON(json: any): ListWeb3SearchItem {
  return ListWeb3SearchItemFromJSONTyped(json, false);
}

export function ListWeb3SearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SearchItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function ListWeb3SearchItemToJSON(value?: ListWeb3SearchItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'name': value.name,
    'imageUrl': value.imageUrl,
  };
}

