export interface UpdateChannelAccountHistoryImportResponseBackfill {
	pendingAccounts: number;
	ledgerFired: boolean;
	listingsFired: boolean;
	messagesFired?: boolean | null;
}
export function UpdateChannelAccountHistoryImportResponseBackfillFromJSON(json: any): UpdateChannelAccountHistoryImportResponseBackfill {
	return UpdateChannelAccountHistoryImportResponseBackfillFromJSONTyped(json, false);
}
export function UpdateChannelAccountHistoryImportResponseBackfillFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateChannelAccountHistoryImportResponseBackfill {
	if (json == null) return json;
	return {
		'pendingAccounts': json['pendingAccounts'],
		'ledgerFired': json['ledgerFired'],
		'listingsFired': json['listingsFired'],
		'messagesFired': json['messagesFired'] ?? undefined,
	};
}
export function UpdateChannelAccountHistoryImportResponseBackfillToJSON(value?: UpdateChannelAccountHistoryImportResponseBackfill | null): any {
	if (value == null) return value;
	return {
		'pendingAccounts': value.pendingAccounts,
		'ledgerFired': value.ledgerFired,
		'listingsFired': value.listingsFired,
		'messagesFired': value.messagesFired,
	};
}
