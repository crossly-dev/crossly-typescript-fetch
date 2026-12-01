export interface GetDeviceOverviewResponseDataExtensionKeptAccounts {
	id: string;
	platform: string;
	label?: string | null;
	username?: string | null;
	status: string;
	/** When the browser last sent this account's sign-in. */
	lastBrowserPushAt?: string | null;
}
export function GetDeviceOverviewResponseDataExtensionKeptAccountsFromJSON(json: any): GetDeviceOverviewResponseDataExtensionKeptAccounts {
	return GetDeviceOverviewResponseDataExtensionKeptAccountsFromJSONTyped(json, false);
}
export function GetDeviceOverviewResponseDataExtensionKeptAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataExtensionKeptAccounts {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'label': json['label'] ?? undefined,
		'username': json['username'] ?? undefined,
		'status': json['status'],
		'lastBrowserPushAt': json['lastBrowserPushAt'] ?? undefined,
	};
}
export function GetDeviceOverviewResponseDataExtensionKeptAccountsToJSON(value?: GetDeviceOverviewResponseDataExtensionKeptAccounts | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'label': value.label,
		'username': value.username,
		'status': value.status,
		'lastBrowserPushAt': value.lastBrowserPushAt,
	};
}
