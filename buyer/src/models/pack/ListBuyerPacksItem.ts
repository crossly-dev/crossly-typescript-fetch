import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerPacksItemChase,
  ListBuyerPacksItemChaseFromJSON,
  ListBuyerPacksItemChaseFromJSONTyped,
  ListBuyerPacksItemChaseToJSON,
} from './ListBuyerPacksItemChase.ts';
import {
  ListBuyerPacksItemTiers,
  ListBuyerPacksItemTiersFromJSON,
  ListBuyerPacksItemTiersFromJSONTyped,
  ListBuyerPacksItemTiersToJSON,
} from './ListBuyerPacksItemTiers.ts';

export interface ListBuyerPacksItem {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  imageUrl?: string | null;
  priceCents: number;
  status: string;
  buybackBps: number;
  buybackDays: number;
  tiers: Array<ListBuyerPacksItemTiers>;
  expectedValueCents: number;
  openable: boolean;
  chase: Array<ListBuyerPacksItemChase>;
}

export function ListBuyerPacksItemFromJSON(json: any): ListBuyerPacksItem {
  return ListBuyerPacksItemFromJSONTyped(json, false);
}

export function ListBuyerPacksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPacksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceCents': json['priceCents'],
    'status': json['status'],
    'buybackBps': json['buybackBps'],
    'buybackDays': json['buybackDays'],
    'tiers': ((json['tiers'] as Array<any>).map(ListBuyerPacksItemTiersFromJSON)),
    'expectedValueCents': json['expectedValueCents'],
    'openable': json['openable'],
    'chase': ((json['chase'] as Array<any>).map(ListBuyerPacksItemChaseFromJSON)),
  };
}

export function ListBuyerPacksItemToJSON(value?: ListBuyerPacksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'title': value.title,
    'description': value.description,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
    'status': value.status,
    'buybackBps': value.buybackBps,
    'buybackDays': value.buybackDays,
    'tiers': ((value.tiers as Array<any>).map(ListBuyerPacksItemTiersToJSON)),
    'expectedValueCents': value.expectedValueCents,
    'openable': value.openable,
    'chase': ((value.chase as Array<any>).map(ListBuyerPacksItemChaseToJSON)),
  };
}

