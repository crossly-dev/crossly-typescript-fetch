import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3SolanaListingRequest {
  owner: string;
  mint: string;
  priceSol: string;
  signature: string;
  expireInDays?: any | null;
}

export function CreateWeb3SolanaListingRequestFromJSON(json: any): CreateWeb3SolanaListingRequest {
  return CreateWeb3SolanaListingRequestFromJSONTyped(json, false);
}

export function CreateWeb3SolanaListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'owner': json['owner'],
    'mint': json['mint'],
    'priceSol': json['priceSol'],
    'signature': json['signature'],
    'expireInDays': !exists(json, 'expireInDays') ? undefined : json['expireInDays'],
  };
}

export function CreateWeb3SolanaListingRequestToJSON(value?: CreateWeb3SolanaListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'owner': value.owner,
    'mint': value.mint,
    'priceSol': value.priceSol,
    'signature': value.signature,
    'expireInDays': value.expireInDays,
  };
}

