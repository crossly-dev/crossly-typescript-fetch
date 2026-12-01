import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3HolderPerksItem {
  id: string;
  chain: ListWeb3HolderPerksItemChainEnum;
  contract: string;
  collectionName?: string | null;
  percentOffBps: number;
  active: boolean;
}

export enum ListWeb3HolderPerksItemChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function ListWeb3HolderPerksItemFromJSON(json: any): ListWeb3HolderPerksItem {
  return ListWeb3HolderPerksItemFromJSONTyped(json, false);
}

export function ListWeb3HolderPerksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3HolderPerksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'chain': json['chain'],
    'contract': json['contract'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'percentOffBps': json['percentOffBps'],
    'active': json['active'],
  };
}

export function ListWeb3HolderPerksItemToJSON(value?: ListWeb3HolderPerksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'chain': value.chain,
    'contract': value.contract,
    'collectionName': value.collectionName,
    'percentOffBps': value.percentOffBps,
    'active': value.active,
  };
}

