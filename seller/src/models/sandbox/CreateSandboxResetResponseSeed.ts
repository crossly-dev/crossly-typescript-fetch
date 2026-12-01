import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSandboxResetResponseSeedItems,
  CreateSandboxResetResponseSeedItemsFromJSON,
  CreateSandboxResetResponseSeedItemsFromJSONTyped,
  CreateSandboxResetResponseSeedItemsToJSON,
} from './CreateSandboxResetResponseSeedItems.ts';
import {
  CreateSandboxResetResponseSeedOrders,
  CreateSandboxResetResponseSeedOrdersFromJSON,
  CreateSandboxResetResponseSeedOrdersFromJSONTyped,
  CreateSandboxResetResponseSeedOrdersToJSON,
} from './CreateSandboxResetResponseSeedOrders.ts';

export interface CreateSandboxResetResponseSeed {
  items: Array<CreateSandboxResetResponseSeedItems>;
  variationGroupListingId?: string | null;
  orders: Array<CreateSandboxResetResponseSeedOrders>;
}

export function CreateSandboxResetResponseSeedFromJSON(json: any): CreateSandboxResetResponseSeed {
  return CreateSandboxResetResponseSeedFromJSONTyped(json, false);
}

export function CreateSandboxResetResponseSeedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxResetResponseSeed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(CreateSandboxResetResponseSeedItemsFromJSON)),
    'variationGroupListingId': !exists(json, 'variationGroupListingId') ? undefined : json['variationGroupListingId'],
    'orders': ((json['orders'] as Array<any>).map(CreateSandboxResetResponseSeedOrdersFromJSON)),
  };
}

export function CreateSandboxResetResponseSeedToJSON(value?: CreateSandboxResetResponseSeed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(CreateSandboxResetResponseSeedItemsToJSON)),
    'variationGroupListingId': value.variationGroupListingId,
    'orders': ((value.orders as Array<any>).map(CreateSandboxResetResponseSeedOrdersToJSON)),
  };
}

