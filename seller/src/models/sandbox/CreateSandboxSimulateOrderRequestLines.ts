import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateOrderRequestLines {
  listingId?: string;
  sku?: string;
  quantity?: number;
  unitPrice?: number;
}

export function CreateSandboxSimulateOrderRequestLinesFromJSON(json: any): CreateSandboxSimulateOrderRequestLines {
  return CreateSandboxSimulateOrderRequestLinesFromJSONTyped(json, false);
}

export function CreateSandboxSimulateOrderRequestLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderRequestLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'unitPrice': !exists(json, 'unitPrice') ? undefined : json['unitPrice'],
  };
}

export function CreateSandboxSimulateOrderRequestLinesToJSON(value?: CreateSandboxSimulateOrderRequestLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'sku': value.sku,
    'quantity': value.quantity,
    'unitPrice': value.unitPrice,
  };
}

