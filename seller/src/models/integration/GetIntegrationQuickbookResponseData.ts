import { exists, mapValues } from '../../runtime.ts';
import {
  CreateIntegrationQuickbookStartResponseDataCompany,
  CreateIntegrationQuickbookStartResponseDataCompanyFromJSON,
  CreateIntegrationQuickbookStartResponseDataCompanyFromJSONTyped,
  CreateIntegrationQuickbookStartResponseDataCompanyToJSON,
} from './CreateIntegrationQuickbookStartResponseDataCompany.ts';
import {
  CreateIntegrationQuickbookStartResponseDataLastSyncCounts,
  CreateIntegrationQuickbookStartResponseDataLastSyncCountsFromJSON,
  CreateIntegrationQuickbookStartResponseDataLastSyncCountsFromJSONTyped,
  CreateIntegrationQuickbookStartResponseDataLastSyncCountsToJSON,
} from './CreateIntegrationQuickbookStartResponseDataLastSyncCounts.ts';
import {
  GetIntegrationQuickbookResponseDataSettings,
  GetIntegrationQuickbookResponseDataSettingsFromJSON,
  GetIntegrationQuickbookResponseDataSettingsFromJSONTyped,
  GetIntegrationQuickbookResponseDataSettingsToJSON,
} from './GetIntegrationQuickbookResponseDataSettings.ts';

export interface GetIntegrationQuickbookResponseData {
  /**
   * False when this Crossly has no Intuit app configured: the page says so, Connect is off.
   */
  configured: boolean;
  /**
   * 'sandbox' | 'production': which Intuit environment this Crossly talks to.
   */
  environment: GetIntegrationQuickbookResponseDataEnvironmentEnum;
  status: GetIntegrationQuickbookResponseDataStatusEnum;
  storefrontId?: string | null;
  company?: CreateIntegrationQuickbookStartResponseDataCompany | null;
  settings?: GetIntegrationQuickbookResponseDataSettings | null;
  connectedAt?: string | null;
  /**
   * When the refresh token runs out if nothing syncs before then (Intuit: 100 days, renewed on every refresh).
   */
  refreshExpiresAt?: string | null;
  lastSyncAt?: string | null;
  lastSyncCounts?: CreateIntegrationQuickbookStartResponseDataLastSyncCounts | null;
  /**
   * One sanitized line, never upstream text.
   */
  lastError?: string | null;
  lastErrorAt?: string | null;
  /**
   * Documents that failed to post (they retry on the next sync).
   */
  failedCount: number;
  /**
   * Documents deleted or voided in QuickBooks after Crossly posted them (out of sync until posted again).
   */
  outOfSyncCount: number;
}

export enum GetIntegrationQuickbookResponseDataEnvironmentEnum {
  Sandbox = 'sandbox',
  Production = 'production'
}/**
*/
export enum GetIntegrationQuickbookResponseDataStatusEnum {
  Active = 'active',
  Revoked = 'revoked',
  NotConnected = 'not_connected',
  Setup = 'setup'
}

export function GetIntegrationQuickbookResponseDataFromJSON(json: any): GetIntegrationQuickbookResponseData {
  return GetIntegrationQuickbookResponseDataFromJSONTyped(json, false);
}

export function GetIntegrationQuickbookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationQuickbookResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'configured': json['configured'],
    'environment': json['environment'],
    'status': json['status'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'company': !exists(json, 'company') ? undefined : CreateIntegrationQuickbookStartResponseDataCompanyFromJSON(json['company']),
    'settings': !exists(json, 'settings') ? undefined : GetIntegrationQuickbookResponseDataSettingsFromJSON(json['settings']),
    'connectedAt': !exists(json, 'connectedAt') ? undefined : json['connectedAt'],
    'refreshExpiresAt': !exists(json, 'refreshExpiresAt') ? undefined : json['refreshExpiresAt'],
    'lastSyncAt': !exists(json, 'lastSyncAt') ? undefined : json['lastSyncAt'],
    'lastSyncCounts': !exists(json, 'lastSyncCounts') ? undefined : CreateIntegrationQuickbookStartResponseDataLastSyncCountsFromJSON(json['lastSyncCounts']),
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'lastErrorAt': !exists(json, 'lastErrorAt') ? undefined : json['lastErrorAt'],
    'failedCount': json['failedCount'],
    'outOfSyncCount': json['outOfSyncCount'],
  };
}

export function GetIntegrationQuickbookResponseDataToJSON(value?: GetIntegrationQuickbookResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'configured': value.configured,
    'environment': value.environment,
    'status': value.status,
    'storefrontId': value.storefrontId,
    'company': CreateIntegrationQuickbookStartResponseDataCompanyToJSON(value.company),
    'settings': GetIntegrationQuickbookResponseDataSettingsToJSON(value.settings),
    'connectedAt': value.connectedAt,
    'refreshExpiresAt': value.refreshExpiresAt,
    'lastSyncAt': value.lastSyncAt,
    'lastSyncCounts': CreateIntegrationQuickbookStartResponseDataLastSyncCountsToJSON(value.lastSyncCounts),
    'lastError': value.lastError,
    'lastErrorAt': value.lastErrorAt,
    'failedCount': value.failedCount,
    'outOfSyncCount': value.outOfSyncCount,
  };
}

