import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3FavoriteRequest {
  chain: CreateWeb3FavoriteRequestChainEnum;
  contract: string;
  tokenId: string;
}

export enum CreateWeb3FavoriteRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function CreateWeb3FavoriteRequestFromJSON(json: any): CreateWeb3FavoriteRequest {
  return CreateWeb3FavoriteRequestFromJSONTyped(json, false);
}

export function CreateWeb3FavoriteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3FavoriteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
  };
}

export function CreateWeb3FavoriteRequestToJSON(value?: CreateWeb3FavoriteRequest | null): any {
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
  };
}

