import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3TransactionRequest {
  chain: CreateWeb3TransactionRequestChainEnum;
  txHash: string;
}

export enum CreateWeb3TransactionRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function CreateWeb3TransactionRequestFromJSON(json: any): CreateWeb3TransactionRequest {
  return CreateWeb3TransactionRequestFromJSONTyped(json, false);
}

export function CreateWeb3TransactionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3TransactionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'txHash': json['txHash'],
  };
}

export function CreateWeb3TransactionRequestToJSON(value?: CreateWeb3TransactionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'txHash': value.txHash,
  };
}

