import { exists, mapValues } from '../../runtime.ts';
/**
 * Role → account. Null = not chosen yet (the role's default is made or found on connect).
 */
export interface CreateIntegrationQuickbookStartResponseDataSettingsAccounts {
  sales?: { [key: string]: any; } | null;
  fees?: { [key: string]: any; } | null;
  cogs?: { [key: string]: any; } | null;
  shippingIncome?: { [key: string]: any; } | null;
  shippingExpense?: { [key: string]: any; } | null;
  clearing?: { [key: string]: any; } | null;
  inventoryAsset?: { [key: string]: any; } | null;
}

export function CreateIntegrationQuickbookStartResponseDataSettingsAccountsFromJSON(json: any): CreateIntegrationQuickbookStartResponseDataSettingsAccounts {
  return CreateIntegrationQuickbookStartResponseDataSettingsAccountsFromJSONTyped(json, false);
}

export function CreateIntegrationQuickbookStartResponseDataSettingsAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponseDataSettingsAccounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales': !exists(json, 'sales') ? undefined : json['sales'],
    'fees': !exists(json, 'fees') ? undefined : json['fees'],
    'cogs': !exists(json, 'cogs') ? undefined : json['cogs'],
    'shippingIncome': !exists(json, 'shippingIncome') ? undefined : json['shippingIncome'],
    'shippingExpense': !exists(json, 'shippingExpense') ? undefined : json['shippingExpense'],
    'clearing': !exists(json, 'clearing') ? undefined : json['clearing'],
    'inventoryAsset': !exists(json, 'inventoryAsset') ? undefined : json['inventoryAsset'],
  };
}

export function CreateIntegrationQuickbookStartResponseDataSettingsAccountsToJSON(value?: CreateIntegrationQuickbookStartResponseDataSettingsAccounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales': value.sales,
    'fees': value.fees,
    'cogs': value.cogs,
    'shippingIncome': value.shippingIncome,
    'shippingExpense': value.shippingExpense,
    'clearing': value.clearing,
    'inventoryAsset': value.inventoryAsset,
  };
}

