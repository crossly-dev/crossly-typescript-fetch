import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateInventoryRequest {
  mode: CreateSandboxSimulateInventoryRequestModeEnum;
  value: number;
  inventoryItemId?: string;
  sku?: string;
}

export enum CreateSandboxSimulateInventoryRequestModeEnum {
  Set = 'set',
  Increase = 'increase',
  Decrease = 'decrease'
}

export function CreateSandboxSimulateInventoryRequestFromJSON(json: any): CreateSandboxSimulateInventoryRequest {
  return CreateSandboxSimulateInventoryRequestFromJSONTyped(json, false);
}

export function CreateSandboxSimulateInventoryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateInventoryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'value': json['value'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
  };
}

export function CreateSandboxSimulateInventoryRequestToJSON(value?: CreateSandboxSimulateInventoryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'value': value.value,
    'inventoryItemId': value.inventoryItemId,
    'sku': value.sku,
  };
}

