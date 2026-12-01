import { exists, mapValues } from '../../runtime.ts';
export interface ListChannelAccountsItemRestock {
  /**
   * Republish automatically when stock returns (default on).
   */
  autoRepublish: boolean;
  /**
   * The marketplace brings the same listing back by itself (Etsy, Shopify, Whatnot, eBay): no setting applies.
   */
  reactivatesInPlace: boolean;
}

export function ListChannelAccountsItemRestockFromJSON(json: any): ListChannelAccountsItemRestock {
  return ListChannelAccountsItemRestockFromJSONTyped(json, false);
}

export function ListChannelAccountsItemRestockFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListChannelAccountsItemRestock {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'autoRepublish': json['autoRepublish'],
    'reactivatesInPlace': json['reactivatesInPlace'],
  };
}

export function ListChannelAccountsItemRestockToJSON(value?: ListChannelAccountsItemRestock | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'autoRepublish': value.autoRepublish,
    'reactivatesInPlace': value.reactivatesInPlace,
  };
}

