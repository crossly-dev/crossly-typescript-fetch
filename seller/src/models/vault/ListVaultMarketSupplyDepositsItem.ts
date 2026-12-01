import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketSupplyDepositsItemExit,
  ListVaultMarketSupplyDepositsItemExitFromJSON,
  ListVaultMarketSupplyDepositsItemExitFromJSONTyped,
  ListVaultMarketSupplyDepositsItemExitToJSON,
} from './ListVaultMarketSupplyDepositsItemExit.ts';

export interface ListVaultMarketSupplyDepositsItem {
  id: string;
  storefrontId?: string | null;
  vaultItemId: string;
  inventoryItemId?: string | null;
  batchId?: string | null;
  partnerId?: string | null;
  bookKey: string;
  status: ListVaultMarketSupplyDepositsItemStatusEnum;
  unitStatus: string;
  lendEnabled: boolean;
  name?: string | null;
  imageUrl?: string | null;
  variantLabel?: string | null;
  autoListBps?: number | null;
  lendWhenIdle: boolean;
  setupNote?: string | null;
  setUpAt?: string | null;
  channelPlatform?: string | null;
  channelSoldAt?: string | null;
  outboundTracking?: string | null;
  exit?: ListVaultMarketSupplyDepositsItemExit | null;
  createdAt: string;
}

export enum ListVaultMarketSupplyDepositsItemStatusEnum {
  Stored = 'stored',
  Cancelled = 'cancelled',
  Listed = 'listed',
  Shipped = 'shipped',
  Inbound = 'inbound',
  SoldOnBook = 'sold_on_book',
  ChannelSold = 'channel_sold'
}

export function ListVaultMarketSupplyDepositsItemFromJSON(json: any): ListVaultMarketSupplyDepositsItem {
  return ListVaultMarketSupplyDepositsItemFromJSONTyped(json, false);
}

export function ListVaultMarketSupplyDepositsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyDepositsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'vaultItemId': json['vaultItemId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'batchId': !exists(json, 'batchId') ? undefined : json['batchId'],
    'partnerId': !exists(json, 'partnerId') ? undefined : json['partnerId'],
    'bookKey': json['bookKey'],
    'status': json['status'],
    'unitStatus': json['unitStatus'],
    'lendEnabled': json['lendEnabled'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'variantLabel': !exists(json, 'variantLabel') ? undefined : json['variantLabel'],
    'autoListBps': !exists(json, 'autoListBps') ? undefined : json['autoListBps'],
    'lendWhenIdle': json['lendWhenIdle'],
    'setupNote': !exists(json, 'setupNote') ? undefined : json['setupNote'],
    'setUpAt': !exists(json, 'setUpAt') ? undefined : json['setUpAt'],
    'channelPlatform': !exists(json, 'channelPlatform') ? undefined : json['channelPlatform'],
    'channelSoldAt': !exists(json, 'channelSoldAt') ? undefined : json['channelSoldAt'],
    'outboundTracking': !exists(json, 'outboundTracking') ? undefined : json['outboundTracking'],
    'exit': !exists(json, 'exit') ? undefined : ListVaultMarketSupplyDepositsItemExitFromJSON(json['exit']),
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketSupplyDepositsItemToJSON(value?: ListVaultMarketSupplyDepositsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storefrontId': value.storefrontId,
    'vaultItemId': value.vaultItemId,
    'inventoryItemId': value.inventoryItemId,
    'batchId': value.batchId,
    'partnerId': value.partnerId,
    'bookKey': value.bookKey,
    'status': value.status,
    'unitStatus': value.unitStatus,
    'lendEnabled': value.lendEnabled,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'variantLabel': value.variantLabel,
    'autoListBps': value.autoListBps,
    'lendWhenIdle': value.lendWhenIdle,
    'setupNote': value.setupNote,
    'setUpAt': value.setUpAt,
    'channelPlatform': value.channelPlatform,
    'channelSoldAt': value.channelSoldAt,
    'outboundTracking': value.outboundTracking,
    'exit': ListVaultMarketSupplyDepositsItemExitToJSON(value.exit),
    'createdAt': value.createdAt,
  };
}

