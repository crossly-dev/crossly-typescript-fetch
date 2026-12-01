import { exists, mapValues } from '../../runtime.ts';
import {
  IntegrationNotionResponseDataCounts,
  IntegrationNotionResponseDataCountsFromJSON,
  IntegrationNotionResponseDataCountsFromJSONTyped,
  IntegrationNotionResponseDataCountsToJSON,
} from './IntegrationNotionResponseDataCounts.ts';
import {
  IntegrationNotionResponseDataDatabases,
  IntegrationNotionResponseDataDatabasesFromJSON,
  IntegrationNotionResponseDataDatabasesFromJSONTyped,
  IntegrationNotionResponseDataDatabasesToJSON,
} from './IntegrationNotionResponseDataDatabases.ts';
import {
  IntegrationNotionResponseDataParentPage,
  IntegrationNotionResponseDataParentPageFromJSON,
  IntegrationNotionResponseDataParentPageFromJSONTyped,
  IntegrationNotionResponseDataParentPageToJSON,
} from './IntegrationNotionResponseDataParentPage.ts';
import {
  IntegrationNotionResponseDataWorkspace,
  IntegrationNotionResponseDataWorkspaceFromJSON,
  IntegrationNotionResponseDataWorkspaceFromJSONTyped,
  IntegrationNotionResponseDataWorkspaceToJSON,
} from './IntegrationNotionResponseDataWorkspace.ts';

export interface IntegrationNotionResponseData {
  /**
   * False when this Crossly has no Notion OAuth connection configured: the page says so, Connect is off.
   */
  configured: boolean;
  status: IntegrationNotionResponseDataStatusEnum;
  /**
   * The store this connection syncs (null = the account's default store).
   */
  storefrontId?: string | null;
  workspace?: IntegrationNotionResponseDataWorkspace | null;
  parentPage?: IntegrationNotionResponseDataParentPage | null;
  databases: Array<IntegrationNotionResponseDataDatabases>;
  listingsEnabled: boolean;
  connectedAt?: string | null;
  lastSyncAt?: string | null;
  lastFullSyncAt?: string | null;
  lastSyncMode?: IntegrationNotionResponseDataLastSyncModeEnum;
  counts?: IntegrationNotionResponseDataCounts | null;
  /**
   * One sanitized line, never upstream text.
   */
  lastError?: string | null;
  lastErrorAt?: string | null;
}

export enum IntegrationNotionResponseDataStatusEnum {
  Active = 'active',
  Revoked = 'revoked',
  NotConnected = 'not_connected',
  ChoosePage = 'choose_page'
}/**
*/
export enum IntegrationNotionResponseDataLastSyncModeEnum {
  Full = 'full',
  Incremental = 'incremental'
}

export function IntegrationNotionResponseDataFromJSON(json: any): IntegrationNotionResponseData {
  return IntegrationNotionResponseDataFromJSONTyped(json, false);
}

export function IntegrationNotionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'configured': json['configured'],
    'status': json['status'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'workspace': !exists(json, 'workspace') ? undefined : IntegrationNotionResponseDataWorkspaceFromJSON(json['workspace']),
    'parentPage': !exists(json, 'parentPage') ? undefined : IntegrationNotionResponseDataParentPageFromJSON(json['parentPage']),
    'databases': ((json['databases'] as Array<any>).map(IntegrationNotionResponseDataDatabasesFromJSON)),
    'listingsEnabled': json['listingsEnabled'],
    'connectedAt': !exists(json, 'connectedAt') ? undefined : json['connectedAt'],
    'lastSyncAt': !exists(json, 'lastSyncAt') ? undefined : json['lastSyncAt'],
    'lastFullSyncAt': !exists(json, 'lastFullSyncAt') ? undefined : json['lastFullSyncAt'],
    'lastSyncMode': !exists(json, 'lastSyncMode') ? undefined : json['lastSyncMode'],
    'counts': !exists(json, 'counts') ? undefined : IntegrationNotionResponseDataCountsFromJSON(json['counts']),
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'lastErrorAt': !exists(json, 'lastErrorAt') ? undefined : json['lastErrorAt'],
  };
}

export function IntegrationNotionResponseDataToJSON(value?: IntegrationNotionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'configured': value.configured,
    'status': value.status,
    'storefrontId': value.storefrontId,
    'workspace': IntegrationNotionResponseDataWorkspaceToJSON(value.workspace),
    'parentPage': IntegrationNotionResponseDataParentPageToJSON(value.parentPage),
    'databases': ((value.databases as Array<any>).map(IntegrationNotionResponseDataDatabasesToJSON)),
    'listingsEnabled': value.listingsEnabled,
    'connectedAt': value.connectedAt,
    'lastSyncAt': value.lastSyncAt,
    'lastFullSyncAt': value.lastFullSyncAt,
    'lastSyncMode': value.lastSyncMode,
    'counts': IntegrationNotionResponseDataCountsToJSON(value.counts),
    'lastError': value.lastError,
    'lastErrorAt': value.lastErrorAt,
  };
}

