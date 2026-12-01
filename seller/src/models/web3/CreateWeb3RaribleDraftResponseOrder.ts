import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3RaribleDraftResponseOrder {
  chain: CreateWeb3RaribleDraftResponseOrderChainEnum;
  maker: string;
  contract: string;
  tokenId: string;
  standard: CreateWeb3RaribleDraftResponseOrderStandardEnum;
  /**
   * The price in the chain's native coin, in wei.
   */
  priceWei: string;
  salt: string;
  /**
   * Unix seconds.
   */
  start: number;
  end: number;
}

export enum CreateWeb3RaribleDraftResponseOrderChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum'
}/**
*/
export enum CreateWeb3RaribleDraftResponseOrderStandardEnum {
  Erc721 = 'erc721',
  Erc1155 = 'erc1155'
}

export function CreateWeb3RaribleDraftResponseOrderFromJSON(json: any): CreateWeb3RaribleDraftResponseOrder {
  return CreateWeb3RaribleDraftResponseOrderFromJSONTyped(json, false);
}

export function CreateWeb3RaribleDraftResponseOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleDraftResponseOrder {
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
    'salt': json['salt'],
    'start': json['start'],
    'end': json['end'],
  };
}

export function CreateWeb3RaribleDraftResponseOrderToJSON(value?: CreateWeb3RaribleDraftResponseOrder | null): any {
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
    'salt': value.salt,
    'start': value.start,
    'end': value.end,
  };
}

