import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3RaribleListingRequest {
  tokenId: string;
  standard: CreateWeb3RaribleListingRequestStandardEnum;
  chain: CreateWeb3RaribleListingRequestChainEnum;
  contract: string;
  maker: string;
  priceWei: string;
  salt: string;
  start: any | null;
  end: any | null;
  signature: string;
}

export enum CreateWeb3RaribleListingRequestStandardEnum {
  Erc721 = 'erc721',
  Erc1155 = 'erc1155'
}/**
*/
export enum CreateWeb3RaribleListingRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum'
}

export function CreateWeb3RaribleListingRequestFromJSON(json: any): CreateWeb3RaribleListingRequest {
  return CreateWeb3RaribleListingRequestFromJSONTyped(json, false);
}

export function CreateWeb3RaribleListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tokenId': json['tokenId'],
    'standard': json['standard'],
    'chain': json['chain'],
    'contract': json['contract'],
    'maker': json['maker'],
    'priceWei': json['priceWei'],
    'salt': json['salt'],
    'start': json['start'],
    'end': json['end'],
    'signature': json['signature'],
  };
}

export function CreateWeb3RaribleListingRequestToJSON(value?: CreateWeb3RaribleListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tokenId': value.tokenId,
    'standard': value.standard,
    'chain': value.chain,
    'contract': value.contract,
    'maker': value.maker,
    'priceWei': value.priceWei,
    'salt': value.salt,
    'start': value.start,
    'end': value.end,
    'signature': value.signature,
  };
}

