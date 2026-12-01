import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3AlertsItemCollection,
  ListWeb3AlertsItemCollectionFromJSON,
  ListWeb3AlertsItemCollectionFromJSONTyped,
  ListWeb3AlertsItemCollectionToJSON,
} from './ListWeb3AlertsItemCollection.ts';
import {
  ListWeb3AlertsItemToken,
  ListWeb3AlertsItemTokenFromJSON,
  ListWeb3AlertsItemTokenFromJSONTyped,
  ListWeb3AlertsItemTokenToJSON,
} from './ListWeb3AlertsItemToken.ts';

export interface ListWeb3AlertsItem {
  id: string;
  chain: string;
  contract: string;
  tokenId?: string | null;
  belowWei: string;
  currency: string;
  lastFiredAt?: string | null;
  createdAt: string;
  collection: ListWeb3AlertsItemCollection;
  token?: ListWeb3AlertsItemToken | null;
  /**
   * The cheapest open Crossly listing the alert covers right now.
   */
  floorWei?: string | null;
}

export function ListWeb3AlertsItemFromJSON(json: any): ListWeb3AlertsItem {
  return ListWeb3AlertsItemFromJSONTyped(json, false);
}

export function ListWeb3AlertsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3AlertsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': !exists(json, 'tokenId') ? undefined : json['tokenId'],
    'belowWei': json['belowWei'],
    'currency': json['currency'],
    'lastFiredAt': !exists(json, 'lastFiredAt') ? undefined : json['lastFiredAt'],
    'createdAt': json['createdAt'],
    'collection': ListWeb3AlertsItemCollectionFromJSON(json['collection']),
    'token': !exists(json, 'token') ? undefined : ListWeb3AlertsItemTokenFromJSON(json['token']),
    'floorWei': !exists(json, 'floorWei') ? undefined : json['floorWei'],
  };
}

export function ListWeb3AlertsItemToJSON(value?: ListWeb3AlertsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'belowWei': value.belowWei,
    'currency': value.currency,
    'lastFiredAt': value.lastFiredAt,
    'createdAt': value.createdAt,
    'collection': ListWeb3AlertsItemCollectionToJSON(value.collection),
    'token': ListWeb3AlertsItemTokenToJSON(value.token),
    'floorWei': value.floorWei,
  };
}

