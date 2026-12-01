import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3BundlesItemItems,
  ListWeb3BundlesItemItemsFromJSON,
  ListWeb3BundlesItemItemsFromJSONTyped,
  ListWeb3BundlesItemItemsToJSON,
} from './ListWeb3BundlesItemItems.ts';

export interface ListWeb3BundlesItem {
  chain: string;
  orderHash: string;
  kind: ListWeb3BundlesItemKindEnum;
  maker: string;
  priceWei: string;
  endTime: string;
  reservedFor?: string | null;
  items: Array<ListWeb3BundlesItemItems>;
}

export enum ListWeb3BundlesItemKindEnum {
  Bundle = 'bundle',
  PrivateListing = 'private_listing'
}

export function ListWeb3BundlesItemFromJSON(json: any): ListWeb3BundlesItem {
  return ListWeb3BundlesItemFromJSONTyped(json, false);
}

export function ListWeb3BundlesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3BundlesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'orderHash': json['orderHash'],
    'kind': json['kind'],
    'maker': json['maker'],
    'priceWei': json['priceWei'],
    'endTime': json['endTime'],
    'reservedFor': !exists(json, 'reservedFor') ? undefined : json['reservedFor'],
    'items': ((json['items'] as Array<any>).map(ListWeb3BundlesItemItemsFromJSON)),
  };
}

export function ListWeb3BundlesItemToJSON(value?: ListWeb3BundlesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'orderHash': value.orderHash,
    'kind': value.kind,
    'maker': value.maker,
    'priceWei': value.priceWei,
    'endTime': value.endTime,
    'reservedFor': value.reservedFor,
    'items': ((value.items as Array<any>).map(ListWeb3BundlesItemItemsToJSON)),
  };
}

