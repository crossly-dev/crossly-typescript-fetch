import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketValueResponseKeysMark,
  GetVaultMarketValueResponseKeysMarkFromJSON,
  GetVaultMarketValueResponseKeysMarkFromJSONTyped,
  GetVaultMarketValueResponseKeysMarkToJSON,
} from './GetVaultMarketValueResponseKeysMark.ts';

export interface ListVaultMarketCollectionWorthItem {
  id: string;
  title: string;
  imageUrl?: string | null;
  skuId?: string | null;
  variantId?: string | null;
  condition: string;
  gradeKey?: string | null;
  bookKey?: string | null;
  mark: GetVaultMarketValueResponseKeysMark;
  watching: boolean;
  depositable: boolean;
}

export function ListVaultMarketCollectionWorthItemFromJSON(json: any): ListVaultMarketCollectionWorthItem {
  return ListVaultMarketCollectionWorthItemFromJSONTyped(json, false);
}

export function ListVaultMarketCollectionWorthItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketCollectionWorthItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'skuId': !exists(json, 'skuId') ? undefined : json['skuId'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'mark': GetVaultMarketValueResponseKeysMarkFromJSON(json['mark']),
    'watching': json['watching'],
    'depositable': json['depositable'],
  };
}

export function ListVaultMarketCollectionWorthItemToJSON(value?: ListVaultMarketCollectionWorthItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'skuId': value.skuId,
    'variantId': value.variantId,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'bookKey': value.bookKey,
    'mark': GetVaultMarketValueResponseKeysMarkToJSON(value.mark),
    'watching': value.watching,
    'depositable': value.depositable,
  };
}

