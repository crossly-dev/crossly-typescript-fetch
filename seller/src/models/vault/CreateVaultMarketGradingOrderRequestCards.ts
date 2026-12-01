import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketGradingOrderRequestCards {
  source: CreateVaultMarketGradingOrderRequestCardsSourceEnum;
  declaredValueCents: number;
  vaultItemId?: string;
  inventoryItemId?: string;
  notes?: string | null;
  addOns?: Array<string>;
}

export enum CreateVaultMarketGradingOrderRequestCardsSourceEnum {
  Vault = 'vault',
  Inventory = 'inventory'
}

export function CreateVaultMarketGradingOrderRequestCardsFromJSON(json: any): CreateVaultMarketGradingOrderRequestCards {
  return CreateVaultMarketGradingOrderRequestCardsFromJSONTyped(json, false);
}

export function CreateVaultMarketGradingOrderRequestCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderRequestCards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'declaredValueCents': json['declaredValueCents'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'addOns': !exists(json, 'addOns') ? undefined : json['addOns'],
  };
}

export function CreateVaultMarketGradingOrderRequestCardsToJSON(value?: CreateVaultMarketGradingOrderRequestCards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'declaredValueCents': value.declaredValueCents,
    'vaultItemId': value.vaultItemId,
    'inventoryItemId': value.inventoryItemId,
    'notes': value.notes,
    'addOns': value.addOns,
  };
}

