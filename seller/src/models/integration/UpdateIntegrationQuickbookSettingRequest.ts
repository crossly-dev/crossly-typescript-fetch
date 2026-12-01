import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateIntegrationQuickbookSettingRequestAccounts,
  UpdateIntegrationQuickbookSettingRequestAccountsFromJSON,
  UpdateIntegrationQuickbookSettingRequestAccountsFromJSONTyped,
  UpdateIntegrationQuickbookSettingRequestAccountsToJSON,
} from './UpdateIntegrationQuickbookSettingRequestAccounts.ts';

export interface UpdateIntegrationQuickbookSettingRequest {
  mode?: UpdateIntegrationQuickbookSettingRequestModeEnum;
  startDate?: string;
  timezone?: string;
  clearing?: UpdateIntegrationQuickbookSettingRequestClearingEnum;
  postCogs?: boolean;
  accounts?: UpdateIntegrationQuickbookSettingRequestAccounts;
  taxCodeId?: string | null;
}

export enum UpdateIntegrationQuickbookSettingRequestModeEnum {
  Summary = 'summary',
  PerOrder = 'per_order'
}/**
*/
export enum UpdateIntegrationQuickbookSettingRequestClearingEnum {
  Single = 'single',
  PerMarketplace = 'per_marketplace'
}

export function UpdateIntegrationQuickbookSettingRequestFromJSON(json: any): UpdateIntegrationQuickbookSettingRequest {
  return UpdateIntegrationQuickbookSettingRequestFromJSONTyped(json, false);
}

export function UpdateIntegrationQuickbookSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationQuickbookSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'startDate': !exists(json, 'startDate') ? undefined : json['startDate'],
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'clearing': !exists(json, 'clearing') ? undefined : json['clearing'],
    'postCogs': !exists(json, 'postCogs') ? undefined : json['postCogs'],
    'accounts': !exists(json, 'accounts') ? undefined : UpdateIntegrationQuickbookSettingRequestAccountsFromJSON(json['accounts']),
    'taxCodeId': !exists(json, 'taxCodeId') ? undefined : json['taxCodeId'],
  };
}

export function UpdateIntegrationQuickbookSettingRequestToJSON(value?: UpdateIntegrationQuickbookSettingRequest | null): any {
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
    'accounts': UpdateIntegrationQuickbookSettingRequestAccountsToJSON(value.accounts),
    'taxCodeId': value.taxCodeId,
  };
}

