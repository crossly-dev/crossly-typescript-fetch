import { exists, mapValues } from '../../runtime.ts';
/**
 * What a manual stock edit on the item page does here (shared/constants/stock-push.ts): `own` is the account's
 * choice (null = follows the store), `storeDefault` the store's, `effective` the one that applies.
 */
export interface ListChannelAccountsItemStockPush {
  effective: ListChannelAccountsItemStockPushEffectiveEnum;
  own?: ListChannelAccountsItemStockPushOwnEnum;
  storeDefault: ListChannelAccountsItemStockPushStoreDefaultEnum;
}

export enum ListChannelAccountsItemStockPushEffectiveEnum {
  Always = 'always',
  Never = 'never',
  Ask = 'ask'
}/**
*/
export enum ListChannelAccountsItemStockPushOwnEnum {
  Always = 'always',
  Never = 'never',
  Ask = 'ask'
}/**
*/
export enum ListChannelAccountsItemStockPushStoreDefaultEnum {
  Always = 'always',
  Never = 'never',
  Ask = 'ask'
}

export function ListChannelAccountsItemStockPushFromJSON(json: any): ListChannelAccountsItemStockPush {
  return ListChannelAccountsItemStockPushFromJSONTyped(json, false);
}

export function ListChannelAccountsItemStockPushFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListChannelAccountsItemStockPush {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'effective': json['effective'],
    'own': !exists(json, 'own') ? undefined : json['own'],
    'storeDefault': json['storeDefault'],
  };
}

export function ListChannelAccountsItemStockPushToJSON(value?: ListChannelAccountsItemStockPush | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'effective': value.effective,
    'own': value.own,
    'storeDefault': value.storeDefault,
  };
}

