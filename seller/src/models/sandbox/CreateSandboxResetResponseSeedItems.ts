import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxResetResponseSeedItems {
  key: string;
  sku: string;
  inventoryItemId: string;
  listingId: string;
  /**
   * platform → the simulated marketplace's listing id
   */
  channels: { [key: string]: any; };
}

export function CreateSandboxResetResponseSeedItemsFromJSON(json: any): CreateSandboxResetResponseSeedItems {
  return CreateSandboxResetResponseSeedItemsFromJSONTyped(json, false);
}

export function CreateSandboxResetResponseSeedItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxResetResponseSeedItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'sku': json['sku'],
    'inventoryItemId': json['inventoryItemId'],
    'listingId': json['listingId'],
    'channels': json['channels'],
  };
}

export function CreateSandboxResetResponseSeedItemsToJSON(value?: CreateSandboxResetResponseSeedItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'sku': value.sku,
    'inventoryItemId': value.inventoryItemId,
    'listingId': value.listingId,
    'channels': value.channels,
  };
}

