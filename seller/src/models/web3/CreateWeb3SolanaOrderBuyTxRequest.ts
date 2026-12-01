import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3SolanaOrderBuyTxRequest {
  buyer: string;
  blockhash: string;
}

export function CreateWeb3SolanaOrderBuyTxRequestFromJSON(json: any): CreateWeb3SolanaOrderBuyTxRequest {
  return CreateWeb3SolanaOrderBuyTxRequestFromJSONTyped(json, false);
}

export function CreateWeb3SolanaOrderBuyTxRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOrderBuyTxRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyer': json['buyer'],
    'blockhash': json['blockhash'],
  };
}

export function CreateWeb3SolanaOrderBuyTxRequestToJSON(value?: CreateWeb3SolanaOrderBuyTxRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyer': value.buyer,
    'blockhash': value.blockhash,
  };
}

