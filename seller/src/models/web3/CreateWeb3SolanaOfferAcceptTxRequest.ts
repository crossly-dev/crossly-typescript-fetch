import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3SolanaOfferAcceptTxRequest {
  seller: string;
  blockhash: string;
}

export function CreateWeb3SolanaOfferAcceptTxRequestFromJSON(json: any): CreateWeb3SolanaOfferAcceptTxRequest {
  return CreateWeb3SolanaOfferAcceptTxRequestFromJSONTyped(json, false);
}

export function CreateWeb3SolanaOfferAcceptTxRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOfferAcceptTxRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seller': json['seller'],
    'blockhash': json['blockhash'],
  };
}

export function CreateWeb3SolanaOfferAcceptTxRequestToJSON(value?: CreateWeb3SolanaOfferAcceptTxRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seller': value.seller,
    'blockhash': value.blockhash,
  };
}

