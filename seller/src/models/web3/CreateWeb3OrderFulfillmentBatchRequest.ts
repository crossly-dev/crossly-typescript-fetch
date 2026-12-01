import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3OrderFulfillmentBatchRequest {
  chain: CreateWeb3OrderFulfillmentBatchRequestChainEnum;
  orderHashes: Array<string>;
}

export enum CreateWeb3OrderFulfillmentBatchRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function CreateWeb3OrderFulfillmentBatchRequestFromJSON(json: any): CreateWeb3OrderFulfillmentBatchRequest {
  return CreateWeb3OrderFulfillmentBatchRequestFromJSONTyped(json, false);
}

export function CreateWeb3OrderFulfillmentBatchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderFulfillmentBatchRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'orderHashes': json['orderHashes'],
  };
}

export function CreateWeb3OrderFulfillmentBatchRequestToJSON(value?: CreateWeb3OrderFulfillmentBatchRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'orderHashes': value.orderHashes,
  };
}

