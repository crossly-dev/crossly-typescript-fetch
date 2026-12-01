import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3SolanaOfferTxRequest {
  mint: string;
  buyer: string;
  priceSol: string;
  blockhash: string;
}

export function CreateWeb3SolanaOfferTxRequestFromJSON(json: any): CreateWeb3SolanaOfferTxRequest {
  return CreateWeb3SolanaOfferTxRequestFromJSONTyped(json, false);
}

export function CreateWeb3SolanaOfferTxRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOfferTxRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mint': json['mint'],
    'buyer': json['buyer'],
    'priceSol': json['priceSol'],
    'blockhash': json['blockhash'],
  };
}

export function CreateWeb3SolanaOfferTxRequestToJSON(value?: CreateWeb3SolanaOfferTxRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mint': value.mint,
    'buyer': value.buyer,
    'priceSol': value.priceSol,
    'blockhash': value.blockhash,
  };
}

