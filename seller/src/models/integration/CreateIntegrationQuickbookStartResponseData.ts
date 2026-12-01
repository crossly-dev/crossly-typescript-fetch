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
  CreateIntegrationQuickbookStartResponseDataSettings,
  CreateIntegrationQuickbookStartResponseDataSettingsFromJSON,
  CreateIntegrationQuickbookStartResponseDataSettingsFromJSONTyped,
  CreateIntegrationQuickbookStartResponseDataSettingsToJSON,
} from './CreateIntegrationQuickbookStartResponseDataSettings.ts';

export interface CreateIntegrationQuickbookStartResponseData {
  /**
   * False when this Crossly has no Intuit app configured: the page says so, Connect is off.
   */
  configured: boolean;
  /**
   * 'sandbox' | 'production': which Intuit environment this Crossly talks to.
   */
  environment: CreateIntegrationQuickbookStartResponseDataEnvironmentEnum;
  status: CreateIntegrationQuickbookStartResponseDataStatusEnum;
  storefrontId?: string | null;
  company?: CreateIntegrationQuickbookStartResponseDataCompany | null;
  settings?: CreateIntegrationQuickbookStartResponseDataSettings | null;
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

export enum CreateIntegrationQuickbookStartResponseDataEnvironmentEnum {
  Sandbox = 'sandbox',
  Production = 'production'
}/**
*/
export enum CreateIntegrationQuickbookStartResponseDataStatusEnum {
  Active = 'active',
  Revoked = 'revoked',
  NotConnected = 'not_connected',
  Setup = 'setup'
}

export function CreateIntegrationQuickbookStartResponseDataFromJSON(json: any): CreateIntegrationQuickbookStartResponseData {
  return CreateIntegrationQuickbookStartResponseDataFromJSONTyped(json, false);
}

export function CreateIntegrationQuickbookStartResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'configured': json['configured'],
    'environment': json['environment'],
    'status': json['status'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'company': !exists(json, 'company') ? undefined : CreateIntegrationQuickbookStartResponseDataCompanyFromJSON(json['company']),
    'settings': !exists(json, 'settings') ? undefined : CreateIntegrationQuickbookStartResponseDataSettingsFromJSON(json['settings']),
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

export function CreateIntegrationQuickbookStartResponseDataToJSON(value?: CreateIntegrationQuickbookStartResponseData | null): any {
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
    'settings': CreateIntegrationQuickbookStartResponseDataSettingsToJSON(value.settings),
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

