import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CollectionItemResponseItemsListing,
  GetWeb3CollectionItemResponseItemsListingFromJSON,
  GetWeb3CollectionItemResponseItemsListingFromJSONTyped,
  GetWeb3CollectionItemResponseItemsListingToJSON,
} from './GetWeb3CollectionItemResponseItemsListing.ts';

export interface GetWeb3CollectionItemResponseItems {
  tokenId: string;
  name?: string | null;
  imageUrl?: string | null;
  thumbUrl?: string | null;
  traits: Array<{ [key: string]: any; }>;
  listing?: GetWeb3CollectionItemResponseItemsListing | null;
  rarityRank?: number | null;
}

export function GetWeb3CollectionItemResponseItemsFromJSON(json: any): GetWeb3CollectionItemResponseItems {
  return GetWeb3CollectionItemResponseItemsFromJSONTyped(json, false);
}

export function GetWeb3CollectionItemResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionItemResponseItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tokenId': json['tokenId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'traits': json['traits'],
    'listing': !exists(json, 'listing') ? undefined : GetWeb3CollectionItemResponseItemsListingFromJSON(json['listing']),
    'rarityRank': !exists(json, 'rarityRank') ? undefined : json['rarityRank'],
  };
}

export function GetWeb3CollectionItemResponseItemsToJSON(value?: GetWeb3CollectionItemResponseItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tokenId': value.tokenId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'thumbUrl': value.thumbUrl,
    'traits': value.traits,
    'listing': GetWeb3CollectionItemResponseItemsListingToJSON(value.listing),
    'rarityRank': value.rarityRank,
  };
}

