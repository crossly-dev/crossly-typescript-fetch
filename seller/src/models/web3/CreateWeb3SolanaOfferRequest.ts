import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3SolanaOfferRequest {
  mint: string;
  buyer: string;
  priceSol: string;
  signature: string;
}

export function CreateWeb3SolanaOfferRequestFromJSON(json: any): CreateWeb3SolanaOfferRequest {
  return CreateWeb3SolanaOfferRequestFromJSONTyped(json, false);
}

export function CreateWeb3SolanaOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOfferRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mint': json['mint'],
    'buyer': json['buyer'],
    'priceSol': json['priceSol'],
    'signature': json['signature'],
  };
}

export function CreateWeb3SolanaOfferRequestToJSON(value?: CreateWeb3SolanaOfferRequest | null): any {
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
    'signature': value.signature,
  };
}

