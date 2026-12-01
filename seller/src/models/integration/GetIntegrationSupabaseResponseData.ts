import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationSupabaseResponseDataCounts,
  GetIntegrationSupabaseResponseDataCountsFromJSON,
  GetIntegrationSupabaseResponseDataCountsFromJSONTyped,
  GetIntegrationSupabaseResponseDataCountsToJSON,
} from './GetIntegrationSupabaseResponseDataCounts.ts';
import {
  GetIntegrationSupabaseResponseDataProject,
  GetIntegrationSupabaseResponseDataProjectFromJSON,
  GetIntegrationSupabaseResponseDataProjectFromJSONTyped,
  GetIntegrationSupabaseResponseDataProjectToJSON,
} from './GetIntegrationSupabaseResponseDataProject.ts';

export interface GetIntegrationSupabaseResponseData {
  /**
   * False when this Crossly has no Supabase OAuth app configured: the page says so, Connect is off.
   */
  configured: boolean;
  status: GetIntegrationSupabaseResponseDataStatusEnum;
  project?: GetIntegrationSupabaseResponseDataProject | null;
  schema: string;
  /**
   * The `crossly` schema version set up in the project (null before the first setup).
   */
  schemaVersion?: number | null;
  connectedAt?: string | null;
  lastSyncAt?: string | null;
  lastFullSyncAt?: string | null;
  lastSyncMode?: GetIntegrationSupabaseResponseDataLastSyncModeEnum;
  counts?: GetIntegrationSupabaseResponseDataCounts | null;
  /**
   * One sanitized line, never upstream text.
   */
  lastError?: string | null;
  lastErrorAt?: string | null;
}

export enum GetIntegrationSupabaseResponseDataStatusEnum {
  Active = 'active',
  Revoked = 'revoked',
  NotConnected = 'not_connected',
  ChooseProject = 'choose_project'
}/**
*/
export enum GetIntegrationSupabaseResponseDataLastSyncModeEnum {
  Full = 'full',
  Incremental = 'incremental'
}

export function GetIntegrationSupabaseResponseDataFromJSON(json: any): GetIntegrationSupabaseResponseData {
  return GetIntegrationSupabaseResponseDataFromJSONTyped(json, false);
}

export function GetIntegrationSupabaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSupabaseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'configured': json['configured'],
    'status': json['status'],
    'project': !exists(json, 'project') ? undefined : GetIntegrationSupabaseResponseDataProjectFromJSON(json['project']),
    'schema': json['schema'],
    'schemaVersion': !exists(json, 'schemaVersion') ? undefined : json['schemaVersion'],
    'connectedAt': !exists(json, 'connectedAt') ? undefined : json['connectedAt'],
    'lastSyncAt': !exists(json, 'lastSyncAt') ? undefined : json['lastSyncAt'],
    'lastFullSyncAt': !exists(json, 'lastFullSyncAt') ? undefined : json['lastFullSyncAt'],
    'lastSyncMode': !exists(json, 'lastSyncMode') ? undefined : json['lastSyncMode'],
    'counts': !exists(json, 'counts') ? undefined : GetIntegrationSupabaseResponseDataCountsFromJSON(json['counts']),
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'lastErrorAt': !exists(json, 'lastErrorAt') ? undefined : json['lastErrorAt'],
  };
}

export function GetIntegrationSupabaseResponseDataToJSON(value?: GetIntegrationSupabaseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'configured': value.configured,
    'status': value.status,
    'project': GetIntegrationSupabaseResponseDataProjectToJSON(value.project),
    'schema': value.schema,
    'schemaVersion': value.schemaVersion,
    'connectedAt': value.connectedAt,
    'lastSyncAt': value.lastSyncAt,
    'lastFullSyncAt': value.lastFullSyncAt,
    'lastSyncMode': value.lastSyncMode,
    'counts': GetIntegrationSupabaseResponseDataCountsToJSON(value.counts),
    'lastError': value.lastError,
    'lastErrorAt': value.lastErrorAt,
  };
}

