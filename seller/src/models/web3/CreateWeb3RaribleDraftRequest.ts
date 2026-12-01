import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3RaribleDraftRequest {
  chain: CreateWeb3RaribleDraftRequestChainEnum;
  maker: string;
  contract: string;
  tokenId: string;
  standard: CreateWeb3RaribleDraftRequestStandardEnum;
  priceWei: string;
  days: any | null;
}

export enum CreateWeb3RaribleDraftRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum'
}/**
*/
export enum CreateWeb3RaribleDraftRequestStandardEnum {
  Erc721 = 'erc721',
  Erc1155 = 'erc1155'
}

export function CreateWeb3RaribleDraftRequestFromJSON(json: any): CreateWeb3RaribleDraftRequest {
  return CreateWeb3RaribleDraftRequestFromJSONTyped(json, false);
}

export function CreateWeb3RaribleDraftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleDraftRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'maker': json['maker'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'standard': json['standard'],
    'priceWei': json['priceWei'],
    'days': json['days'],
  };
}

export function CreateWeb3RaribleDraftRequestToJSON(value?: CreateWeb3RaribleDraftRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'maker': value.maker,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'standard': value.standard,
    'priceWei': value.priceWei,
    'days': value.days,
  };
}

