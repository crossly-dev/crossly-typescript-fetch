import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3BrowseTokensItemListing,
  ListWeb3BrowseTokensItemListingFromJSON,
  ListWeb3BrowseTokensItemListingFromJSONTyped,
  ListWeb3BrowseTokensItemListingToJSON,
} from './ListWeb3BrowseTokensItemListing.ts';

export interface ListWeb3BrowseTokensItem {
  chain: string;
  contract: string;
  tokenId: string;
  name?: string | null;
  imageUrl?: string | null;
  thumbUrl?: string | null;
  collectionName?: string | null;
  /**
   * The collection's readable URL segment.
   */
  slug?: string | null;
  listing?: ListWeb3BrowseTokensItemListing | null;
}

export function ListWeb3BrowseTokensItemFromJSON(json: any): ListWeb3BrowseTokensItem {
  return ListWeb3BrowseTokensItemFromJSONTyped(json, false);
}

export function ListWeb3BrowseTokensItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3BrowseTokensItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'listing': !exists(json, 'listing') ? undefined : ListWeb3BrowseTokensItemListingFromJSON(json['listing']),
  };
}

export function ListWeb3BrowseTokensItemToJSON(value?: ListWeb3BrowseTokensItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'thumbUrl': value.thumbUrl,
    'collectionName': value.collectionName,
    'slug': value.slug,
    'listing': ListWeb3BrowseTokensItemListingToJSON(value.listing),
  };
}

