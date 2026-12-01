import { exists } from '../../runtime.ts';
import { IntegrationNotionResponseDataCounts, IntegrationNotionResponseDataCountsFromJSON, IntegrationNotionResponseDataCountsToJSON } from './IntegrationNotionResponseDataCounts.ts';
import { IntegrationNotionResponseDataDatabases, IntegrationNotionResponseDataDatabasesFromJSON, IntegrationNotionResponseDataDatabasesToJSON } from './IntegrationNotionResponseDataDatabases.ts';
import { IntegrationNotionResponseDataParentPage, IntegrationNotionResponseDataParentPageFromJSON, IntegrationNotionResponseDataParentPageToJSON } from './IntegrationNotionResponseDataParentPage.ts';
import { IntegrationNotionResponseDataWorkspace, IntegrationNotionResponseDataWorkspaceFromJSON, IntegrationNotionResponseDataWorkspaceToJSON } from './IntegrationNotionResponseDataWorkspace.ts';
export interface IntegrationNotionResponseData {
	/** False when this Crossly has no Notion OAuth connection configured: the page says so, Connect is off. */
	configured: boolean;
	status: IntegrationNotionResponseDataStatusEnum;
	/** The store this connection syncs (null = the account's default store). */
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
	/** One sanitized line, never upstream text. */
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
	if (json == null) return json;
	return {
		'configured': json['configured'],
		'status': json['status'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'workspace': !exists(json, 'workspace') ? undefined : IntegrationNotionResponseDataWorkspaceFromJSON(json['workspace']),
		'parentPage': !exists(json, 'parentPage') ? undefined : IntegrationNotionResponseDataParentPageFromJSON(json['parentPage']),
		'databases': ((json['databases'] as Array<any>).map(IntegrationNotionResponseDataDatabasesFromJSON)),
		'listingsEnabled': json['listingsEnabled'],
		'connectedAt': json['connectedAt'] ?? undefined,
		'lastSyncAt': json['lastSyncAt'] ?? undefined,
		'lastFullSyncAt': json['lastFullSyncAt'] ?? undefined,
		'lastSyncMode': json['lastSyncMode'] ?? undefined,
		'counts': !exists(json, 'counts') ? undefined : IntegrationNotionResponseDataCountsFromJSON(json['counts']),
		'lastError': json['lastError'] ?? undefined,
		'lastErrorAt': json['lastErrorAt'] ?? undefined,
	};
}
export function IntegrationNotionResponseDataToJSON(value?: IntegrationNotionResponseData | null): any {
	if (value == null) return value;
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
