import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3SolanaOfferCancelTxRequest {
  blockhash: string;
}

export function CreateWeb3SolanaOfferCancelTxRequestFromJSON(json: any): CreateWeb3SolanaOfferCancelTxRequest {
  return CreateWeb3SolanaOfferCancelTxRequestFromJSONTyped(json, false);
}

export function CreateWeb3SolanaOfferCancelTxRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOfferCancelTxRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'blockhash': json['blockhash'],
  };
}

export function CreateWeb3SolanaOfferCancelTxRequestToJSON(value?: CreateWeb3SolanaOfferCancelTxRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'blockhash': value.blockhash,
  };
}

