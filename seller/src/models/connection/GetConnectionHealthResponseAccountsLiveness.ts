export interface GetConnectionHealthResponseAccountsLiveness {
	/** The clean "the browser pushed cookies" signal. */
	lastBrowserPushAt?: string | null;
	lastBrowserPushAgo: string;
	/**
	 * Also stamped by the executor on any successful server-side call, so it
	 * is NOT evidence the extension is alive. Exposed for debugging only.
	 */
	lastSyncedAt?: string | null;
	/** Last server-exec attempt, success or fail. */
	lastUsedAt?: string | null;
	lastUsedAgo: string;
	authFailureStreak: number;
}
export function GetConnectionHealthResponseAccountsLivenessFromJSON(json: any): GetConnectionHealthResponseAccountsLiveness {
	return GetConnectionHealthResponseAccountsLivenessFromJSONTyped(json, false);
}
export function GetConnectionHealthResponseAccountsLivenessFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionHealthResponseAccountsLiveness {
	if (json == null) return json;
	return {
		'lastBrowserPushAt': json['lastBrowserPushAt'] ?? undefined,
		'lastBrowserPushAgo': json['lastBrowserPushAgo'],
		'lastSyncedAt': json['lastSyncedAt'] ?? undefined,
		'lastUsedAt': json['lastUsedAt'] ?? undefined,
		'lastUsedAgo': json['lastUsedAgo'],
		'authFailureStreak': json['authFailureStreak'],
	};
}
export function GetConnectionHealthResponseAccountsLivenessToJSON(value?: GetConnectionHealthResponseAccountsLiveness | null): any {
	if (value == null) return value;
	return {
		'lastBrowserPushAt': value.lastBrowserPushAt,
		'lastBrowserPushAgo': value.lastBrowserPushAgo,
		'lastSyncedAt': value.lastSyncedAt,
		'lastUsedAt': value.lastUsedAt,
		'lastUsedAgo': value.lastUsedAgo,
		'authFailureStreak': value.authFailureStreak,
	};
}
