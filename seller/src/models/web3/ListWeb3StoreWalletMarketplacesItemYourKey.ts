import { exists, mapValues } from '../../runtime.ts';
/**
 * The seller's own key, when one is saved (only its last four characters).
 */
export interface ListWeb3StoreWalletMarketplacesItemYourKey {
  last4: string;
  verified: boolean;
}

export function ListWeb3StoreWalletMarketplacesItemYourKeyFromJSON(json: any): ListWeb3StoreWalletMarketplacesItemYourKey {
  return ListWeb3StoreWalletMarketplacesItemYourKeyFromJSONTyped(json, false);
}

export function ListWeb3StoreWalletMarketplacesItemYourKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3StoreWalletMarketplacesItemYourKey {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'last4': json['last4'],
    'verified': json['verified'],
  };
}

export function ListWeb3StoreWalletMarketplacesItemYourKeyToJSON(value?: ListWeb3StoreWalletMarketplacesItemYourKey | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'last4': value.last4,
    'verified': value.verified,
  };
}

