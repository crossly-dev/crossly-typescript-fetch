export interface ListIntegrationQuickbookAccountsItem {
	id: string;
	name: string;
	/** Fully qualified ("Parent:Child"). */
	fullName: string;
	accountType: string;
	accountSubType?: string | null;
	currency?: string | null;
}
export function ListIntegrationQuickbookAccountsItemFromJSON(json: any): ListIntegrationQuickbookAccountsItem {
	return ListIntegrationQuickbookAccountsItemFromJSONTyped(json, false);
}
export function ListIntegrationQuickbookAccountsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationQuickbookAccountsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'fullName': json['fullName'],
		'accountType': json['accountType'],
		'accountSubType': json['accountSubType'] ?? undefined,
		'currency': json['currency'] ?? undefined,
	};
}
export function ListIntegrationQuickbookAccountsItemToJSON(value?: ListIntegrationQuickbookAccountsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'fullName': value.fullName,
		'accountType': value.accountType,
		'accountSubType': value.accountSubType,
		'currency': value.currency,
	};
}
