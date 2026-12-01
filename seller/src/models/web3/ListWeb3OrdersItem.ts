import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3ListingsItemTrait,
  ListWeb3ListingsItemTraitFromJSON,
  ListWeb3ListingsItemTraitFromJSONTyped,
  ListWeb3ListingsItemTraitToJSON,
} from './ListWeb3ListingsItemTrait.ts';

export interface ListWeb3OrdersItem {
  orderHash: string;
  /**
   * crossly (Seaport on EVM, the Crossly Auction House on Solana), or tensor / magic_eden for a Solana listing.
   */
  marketplace: string;
  chain: string;
  kind: string;
  maker: string;
  contract: string;
  tokenId?: string | null;
  quantity: number;
  currency: string;
  priceWei: string;
  startPriceWei: string;
  endPriceWei?: string | null;
  startTime: Date;
  endTime: Date;
  itemName?: string | null;
  itemImage?: string | null;
  collectionName?: string | null;
  createdAt: Date;
  trait?: ListWeb3ListingsItemTrait | null;
  status: string;
}

export function ListWeb3OrdersItemFromJSON(json: any): ListWeb3OrdersItem {
  return ListWeb3OrdersItemFromJSONTyped(json, false);
}

export function ListWeb3OrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3OrdersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderHash': json['orderHash'],
    'marketplace': json['marketplace'],
    'chain': json['chain'],
    'kind': json['kind'],
    'maker': json['maker'],
    'contract': json['contract'],
    'tokenId': !exists(json, 'tokenId') ? undefined : json['tokenId'],
    'quantity': json['quantity'],
    'currency': json['currency'],
    'priceWei': json['priceWei'],
    'startPriceWei': json['startPriceWei'],
    'endPriceWei': !exists(json, 'endPriceWei') ? undefined : json['endPriceWei'],
    'startTime': (new Date(json['startTime'])),
    'endTime': (new Date(json['endTime'])),
    'itemName': !exists(json, 'itemName') ? undefined : json['itemName'],
    'itemImage': !exists(json, 'itemImage') ? undefined : json['itemImage'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'createdAt': (new Date(json['createdAt'])),
    'trait': !exists(json, 'trait') ? undefined : ListWeb3ListingsItemTraitFromJSON(json['trait']),
    'status': json['status'],
  };
}

export function ListWeb3OrdersItemToJSON(value?: ListWeb3OrdersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderHash': value.orderHash,
    'marketplace': value.marketplace,
    'chain': value.chain,
    'kind': value.kind,
    'maker': value.maker,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'quantity': value.quantity,
    'currency': value.currency,
    'priceWei': value.priceWei,
    'startPriceWei': value.startPriceWei,
    'endPriceWei': value.endPriceWei,
    'startTime': (value.startTime.toISOString()),
    'endTime': (value.endTime.toISOString()),
    'itemName': value.itemName,
    'itemImage': value.itemImage,
    'collectionName': value.collectionName,
    'createdAt': (value.createdAt.toISOString()),
    'trait': ListWeb3ListingsItemTraitToJSON(value.trait),
    'status': value.status,
  };
}

