import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3MarketplaceKeysItemYourKey,
  ListWeb3MarketplaceKeysItemYourKeyFromJSON,
  ListWeb3MarketplaceKeysItemYourKeyFromJSONTyped,
  ListWeb3MarketplaceKeysItemYourKeyToJSON,
} from './ListWeb3MarketplaceKeysItemYourKey.ts';

export interface ListWeb3MarketplaceKeysItem {
  marketplace: ListWeb3MarketplaceKeysItemMarketplaceEnum;
  /**
   * Crossly has its own key for this marketplace (so it works without yours).
   */
  platformKey: boolean;
  yourKey?: ListWeb3MarketplaceKeysItemYourKey | null;
}

export enum ListWeb3MarketplaceKeysItemMarketplaceEnum {
  Rarible = 'rarible',
  MagicEden = 'magic_eden',
  Tensor = 'tensor',
  Opensea = 'opensea'
}

export function ListWeb3MarketplaceKeysItemFromJSON(json: any): ListWeb3MarketplaceKeysItem {
  return ListWeb3MarketplaceKeysItemFromJSONTyped(json, false);
}

export function ListWeb3MarketplaceKeysItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3MarketplaceKeysItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketplace': json['marketplace'],
    'platformKey': json['platformKey'],
    'yourKey': !exists(json, 'yourKey') ? undefined : ListWeb3MarketplaceKeysItemYourKeyFromJSON(json['yourKey']),
  };
}

export function ListWeb3MarketplaceKeysItemToJSON(value?: ListWeb3MarketplaceKeysItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketplace': value.marketplace,
    'platformKey': value.platformKey,
    'yourKey': ListWeb3MarketplaceKeysItemYourKeyToJSON(value.yourKey),
  };
}

