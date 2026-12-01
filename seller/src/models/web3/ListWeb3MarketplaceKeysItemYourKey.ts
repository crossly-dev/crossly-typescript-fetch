import { exists, mapValues } from '../../runtime.ts';
/**
 * Your key, if you added one: only its last four characters.
 */
export interface ListWeb3MarketplaceKeysItemYourKey {
  last4: string;
  verified: boolean;
  updatedAt: string;
}

export function ListWeb3MarketplaceKeysItemYourKeyFromJSON(json: any): ListWeb3MarketplaceKeysItemYourKey {
  return ListWeb3MarketplaceKeysItemYourKeyFromJSONTyped(json, false);
}

export function ListWeb3MarketplaceKeysItemYourKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3MarketplaceKeysItemYourKey {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'last4': json['last4'],
    'verified': json['verified'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListWeb3MarketplaceKeysItemYourKeyToJSON(value?: ListWeb3MarketplaceKeysItemYourKey | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'last4': value.last4,
    'verified': value.verified,
    'updatedAt': value.updatedAt,
  };
}

