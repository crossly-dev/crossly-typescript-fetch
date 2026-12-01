export interface CreatePlatformAccountHistoryImportResponse {
	pendingAccounts: number;
	/** The account rows the window was saved on (user_platform_accounts / platform_connections ids). */
	accountIds?: Array<string> | null;
	ledgerFired: boolean;
	listingsFired: boolean;
	messagesFired?: boolean | null;
	ok: boolean;
}
export function CreatePlatformAccountHistoryImportResponseFromJSON(json: any): CreatePlatformAccountHistoryImportResponse {
	return CreatePlatformAccountHistoryImportResponseFromJSONTyped(json, false);
}
export function CreatePlatformAccountHistoryImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountHistoryImportResponse {
	if (json == null) return json;
	return {
		'pendingAccounts': json['pendingAccounts'],
		'accountIds': json['accountIds'] ?? undefined,
		'ledgerFired': json['ledgerFired'],
		'listingsFired': json['listingsFired'],
		'messagesFired': json['messagesFired'] ?? undefined,
		'ok': json['ok'],
	};
}
export function CreatePlatformAccountHistoryImportResponseToJSON(value?: CreatePlatformAccountHistoryImportResponse | null): any {
	if (value == null) return value;
	return {
		'pendingAccounts': value.pendingAccounts,
		'accountIds': value.accountIds,
		'ledgerFired': value.ledgerFired,
		'listingsFired': value.listingsFired,
		'messagesFired': value.messagesFired,
		'ok': value.ok,
	};
}
