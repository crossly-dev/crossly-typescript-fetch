import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSupplyShipmentResponseItems {
  depositId: string;
  inventoryItemId?: string | null;
  vaultItemId: string;
  name?: string | null;
  imageUrl?: string | null;
  declaredValueCents?: number | null;
  status: GetVaultMarketSupplyShipmentResponseItemsStatusEnum;
  received: boolean;
  receivedAt?: string | null;
}

export enum GetVaultMarketSupplyShipmentResponseItemsStatusEnum {
  Listed = 'listed',
  Received = 'received',
  Graded = 'graded',
  Authenticated = 'authenticated',
  InTransit = 'in_transit',
  ShippingOut = 'shipping_out'
}

export function GetVaultMarketSupplyShipmentResponseItemsFromJSON(json: any): GetVaultMarketSupplyShipmentResponseItems {
  return GetVaultMarketSupplyShipmentResponseItemsFromJSONTyped(json, false);
}

export function GetVaultMarketSupplyShipmentResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyShipmentResponseItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'depositId': json['depositId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'vaultItemId': json['vaultItemId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'declaredValueCents': !exists(json, 'declaredValueCents') ? undefined : json['declaredValueCents'],
    'status': json['status'],
    'received': json['received'],
    'receivedAt': !exists(json, 'receivedAt') ? undefined : json['receivedAt'],
  };
}

export function GetVaultMarketSupplyShipmentResponseItemsToJSON(value?: GetVaultMarketSupplyShipmentResponseItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'depositId': value.depositId,
    'inventoryItemId': value.inventoryItemId,
    'vaultItemId': value.vaultItemId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'declaredValueCents': value.declaredValueCents,
    'status': value.status,
    'received': value.received,
    'receivedAt': value.receivedAt,
  };
}

