import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3PhygitalRequest {
  chain: CreateWeb3PhygitalRequestChainEnum;
  contract: string;
  tokenId: string;
  inventoryItemId: string;
  title: string;
  description?: string | null;
}

export enum CreateWeb3PhygitalRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function CreateWeb3PhygitalRequestFromJSON(json: any): CreateWeb3PhygitalRequest {
  return CreateWeb3PhygitalRequestFromJSONTyped(json, false);
}

export function CreateWeb3PhygitalRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'inventoryItemId': json['inventoryItemId'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
  };
}

export function CreateWeb3PhygitalRequestToJSON(value?: CreateWeb3PhygitalRequest | null): any {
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
    'inventoryItemId': value.inventoryItemId,
    'title': value.title,
    'description': value.description,
  };
}

