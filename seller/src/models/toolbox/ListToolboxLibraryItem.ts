import { exists, mapValues } from '../../runtime.ts';
import {
  ListToolboxAssetsItem,
  ListToolboxAssetsItemFromJSON,
  ListToolboxAssetsItemFromJSONTyped,
  ListToolboxAssetsItemToJSON,
} from './ListToolboxAssetsItem.ts';
import {
  ListToolboxLibraryItemPurchase,
  ListToolboxLibraryItemPurchaseFromJSON,
  ListToolboxLibraryItemPurchaseFromJSONTyped,
  ListToolboxLibraryItemPurchaseToJSON,
} from './ListToolboxLibraryItemPurchase.ts';

export interface ListToolboxLibraryItem {
  asset: ListToolboxAssetsItem;
  licence: ListToolboxLibraryItemLicenceEnum;
  purchase?: ListToolboxLibraryItemPurchase | null;
  lastUsedAt?: string | null;
}

export enum ListToolboxLibraryItemLicenceEnum {
  Free = 'free',
  Purchased = 'purchased',
  Own = 'own'
}

export function ListToolboxLibraryItemFromJSON(json: any): ListToolboxLibraryItem {
  return ListToolboxLibraryItemFromJSONTyped(json, false);
}

export function ListToolboxLibraryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxLibraryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'asset': ListToolboxAssetsItemFromJSON(json['asset']),
    'licence': json['licence'],
    'purchase': !exists(json, 'purchase') ? undefined : ListToolboxLibraryItemPurchaseFromJSON(json['purchase']),
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : json['lastUsedAt'],
  };
}

export function ListToolboxLibraryItemToJSON(value?: ListToolboxLibraryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'asset': ListToolboxAssetsItemToJSON(value.asset),
    'licence': value.licence,
    'purchase': ListToolboxLibraryItemPurchaseToJSON(value.purchase),
    'lastUsedAt': value.lastUsedAt,
  };
}

