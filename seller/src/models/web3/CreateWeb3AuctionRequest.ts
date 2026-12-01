import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3AuctionRequest {
  chain: CreateWeb3AuctionRequestChainEnum;
  contract: string;
  tokenId: string;
  reserve: string;
  hours: any | null;
}

export enum CreateWeb3AuctionRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function CreateWeb3AuctionRequestFromJSON(json: any): CreateWeb3AuctionRequest {
  return CreateWeb3AuctionRequestFromJSONTyped(json, false);
}

export function CreateWeb3AuctionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3AuctionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'reserve': json['reserve'],
    'hours': json['hours'],
  };
}

export function CreateWeb3AuctionRequestToJSON(value?: CreateWeb3AuctionRequest | null): any {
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
    'reserve': value.reserve,
    'hours': value.hours,
  };
}

