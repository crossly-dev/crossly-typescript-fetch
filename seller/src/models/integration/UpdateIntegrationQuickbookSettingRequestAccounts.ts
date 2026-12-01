import { exists, mapValues } from '../../runtime.ts';
export interface UpdateIntegrationQuickbookSettingRequestAccounts {
  sales?: string | null;
  shippingIncome?: string | null;
  fees?: string | null;
  shippingExpense?: string | null;
  clearing?: string | null;
  cogs?: string | null;
  inventoryAsset?: string | null;
}

export function UpdateIntegrationQuickbookSettingRequestAccountsFromJSON(json: any): UpdateIntegrationQuickbookSettingRequestAccounts {
  return UpdateIntegrationQuickbookSettingRequestAccountsFromJSONTyped(json, false);
}

export function UpdateIntegrationQuickbookSettingRequestAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationQuickbookSettingRequestAccounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales': !exists(json, 'sales') ? undefined : json['sales'],
    'shippingIncome': !exists(json, 'shippingIncome') ? undefined : json['shippingIncome'],
    'fees': !exists(json, 'fees') ? undefined : json['fees'],
    'shippingExpense': !exists(json, 'shippingExpense') ? undefined : json['shippingExpense'],
    'clearing': !exists(json, 'clearing') ? undefined : json['clearing'],
    'cogs': !exists(json, 'cogs') ? undefined : json['cogs'],
    'inventoryAsset': !exists(json, 'inventoryAsset') ? undefined : json['inventoryAsset'],
  };
}

export function UpdateIntegrationQuickbookSettingRequestAccountsToJSON(value?: UpdateIntegrationQuickbookSettingRequestAccounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales': value.sales,
    'shippingIncome': value.shippingIncome,
    'fees': value.fees,
    'shippingExpense': value.shippingExpense,
    'clearing': value.clearing,
    'cogs': value.cogs,
    'inventoryAsset': value.inventoryAsset,
  };
}

