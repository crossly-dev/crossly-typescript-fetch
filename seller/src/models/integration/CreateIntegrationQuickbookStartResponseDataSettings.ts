import { exists, mapValues } from '../../runtime.ts';
import {
  CreateIntegrationQuickbookStartResponseDataSettingsAccounts,
  CreateIntegrationQuickbookStartResponseDataSettingsAccountsFromJSON,
  CreateIntegrationQuickbookStartResponseDataSettingsAccountsFromJSONTyped,
  CreateIntegrationQuickbookStartResponseDataSettingsAccountsToJSON,
} from './CreateIntegrationQuickbookStartResponseDataSettingsAccounts.ts';

export interface CreateIntegrationQuickbookStartResponseDataSettings {
  mode: CreateIntegrationQuickbookStartResponseDataSettingsModeEnum;
  /**
   * YYYY-MM-DD in `timezone`: sales detected before it are never posted.
   */
  startDate: string;
  /**
   * IANA zone the daily summaries are cut in.
   */
  timezone: string;
  clearing: CreateIntegrationQuickbookStartResponseDataSettingsClearingEnum;
  /**
   * Post a COGS journal entry from the item cost Crossly recorded at sale time.
   */
  postCogs: boolean;
  accounts: CreateIntegrationQuickbookStartResponseDataSettingsAccounts;
  /**
   * Companies outside the US: the tax code every line carries (an exempt / out-of-scope code). Null in the US.
   */
  taxCodeId?: string | null;
}

export enum CreateIntegrationQuickbookStartResponseDataSettingsModeEnum {
  Summary = 'summary',
  PerOrder = 'per_order'
}/**
*/
export enum CreateIntegrationQuickbookStartResponseDataSettingsClearingEnum {
  Single = 'single',
  PerMarketplace = 'per_marketplace'
}

export function CreateIntegrationQuickbookStartResponseDataSettingsFromJSON(json: any): CreateIntegrationQuickbookStartResponseDataSettings {
  return CreateIntegrationQuickbookStartResponseDataSettingsFromJSONTyped(json, false);
}

export function CreateIntegrationQuickbookStartResponseDataSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponseDataSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'startDate': json['startDate'],
    'timezone': json['timezone'],
    'clearing': json['clearing'],
    'postCogs': json['postCogs'],
    'accounts': CreateIntegrationQuickbookStartResponseDataSettingsAccountsFromJSON(json['accounts']),
    'taxCodeId': !exists(json, 'taxCodeId') ? undefined : json['taxCodeId'],
  };
}

export function CreateIntegrationQuickbookStartResponseDataSettingsToJSON(value?: CreateIntegrationQuickbookStartResponseDataSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'startDate': value.startDate,
    'timezone': value.timezone,
    'clearing': value.clearing,
    'postCogs': value.postCogs,
    'accounts': CreateIntegrationQuickbookStartResponseDataSettingsAccountsToJSON(value.accounts),
    'taxCodeId': value.taxCodeId,
  };
}

