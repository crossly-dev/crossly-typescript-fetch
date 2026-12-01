import { exists, mapValues } from '../../runtime.ts';
import {
  IdName,
  IdNameFromJSON,
  IdNameFromJSONTyped,
  IdNameToJSON,
} from '../common/IdName.ts';

/**
 * Role → account. Null = not chosen yet (the role's default is made or found on connect).
 */
export interface GetIntegrationQuickbookResponseDataSettingsAccounts {
  sales?: IdName | null;
  fees?: IdName | null;
  cogs?: IdName | null;
  shippingIncome?: IdName | null;
  shippingExpense?: IdName | null;
  clearing?: IdName | null;
  inventoryAsset?: IdName | null;
}

export function GetIntegrationQuickbookResponseDataSettingsAccountsFromJSON(json: any): GetIntegrationQuickbookResponseDataSettingsAccounts {
  return GetIntegrationQuickbookResponseDataSettingsAccountsFromJSONTyped(json, false);
}

export function GetIntegrationQuickbookResponseDataSettingsAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationQuickbookResponseDataSettingsAccounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales': !exists(json, 'sales') ? undefined : IdNameFromJSON(json['sales']),
    'fees': !exists(json, 'fees') ? undefined : IdNameFromJSON(json['fees']),
    'cogs': !exists(json, 'cogs') ? undefined : IdNameFromJSON(json['cogs']),
    'shippingIncome': !exists(json, 'shippingIncome') ? undefined : IdNameFromJSON(json['shippingIncome']),
    'shippingExpense': !exists(json, 'shippingExpense') ? undefined : IdNameFromJSON(json['shippingExpense']),
    'clearing': !exists(json, 'clearing') ? undefined : IdNameFromJSON(json['clearing']),
    'inventoryAsset': !exists(json, 'inventoryAsset') ? undefined : IdNameFromJSON(json['inventoryAsset']),
  };
}

export function GetIntegrationQuickbookResponseDataSettingsAccountsToJSON(value?: GetIntegrationQuickbookResponseDataSettingsAccounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales': IdNameToJSON(value.sales),
    'fees': IdNameToJSON(value.fees),
    'cogs': IdNameToJSON(value.cogs),
    'shippingIncome': IdNameToJSON(value.shippingIncome),
    'shippingExpense': IdNameToJSON(value.shippingExpense),
    'clearing': IdNameToJSON(value.clearing),
    'inventoryAsset': IdNameToJSON(value.inventoryAsset),
  };
}

