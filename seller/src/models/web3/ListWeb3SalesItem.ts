import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3AlertsItemCollection,
  ListWeb3AlertsItemCollectionFromJSON,
  ListWeb3AlertsItemCollectionFromJSONTyped,
  ListWeb3AlertsItemCollectionToJSON,
} from './ListWeb3AlertsItemCollection.ts';
import {
  ListWeb3SalesItemToken,
  ListWeb3SalesItemTokenFromJSON,
  ListWeb3SalesItemTokenFromJSONTyped,
  ListWeb3SalesItemTokenToJSON,
} from './ListWeb3SalesItemToken.ts';

export interface ListWeb3SalesItem {
  chain: string;
  contract: string;
  tokenId?: string | null;
  marketplace: string;
  from?: string | null;
  to?: string | null;
  priceWei?: string | null;
  currency?: string | null;
  txHash?: string | null;
  at: string;
  collection: ListWeb3AlertsItemCollection;
  token: ListWeb3SalesItemToken;
}

export function ListWeb3SalesItemFromJSON(json: any): ListWeb3SalesItem {
  return ListWeb3SalesItemFromJSONTyped(json, false);
}

export function ListWeb3SalesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SalesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': !exists(json, 'tokenId') ? undefined : json['tokenId'],
    'marketplace': json['marketplace'],
    'from': !exists(json, 'from') ? undefined : json['from'],
    'to': !exists(json, 'to') ? undefined : json['to'],
    'priceWei': !exists(json, 'priceWei') ? undefined : json['priceWei'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'txHash': !exists(json, 'txHash') ? undefined : json['txHash'],
    'at': json['at'],
    'collection': ListWeb3AlertsItemCollectionFromJSON(json['collection']),
    'token': ListWeb3SalesItemTokenFromJSON(json['token']),
  };
}

export function ListWeb3SalesItemToJSON(value?: ListWeb3SalesItem | null): any {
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
    'marketplace': value.marketplace,
    'from': value.from,
    'to': value.to,
    'priceWei': value.priceWei,
    'currency': value.currency,
    'txHash': value.txHash,
    'at': value.at,
    'collection': ListWeb3AlertsItemCollectionToJSON(value.collection),
    'token': ListWeb3SalesItemTokenToJSON(value.token),
  };
}

