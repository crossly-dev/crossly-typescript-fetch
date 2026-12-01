export interface GetConnectionHealthResponseExtension {
	/**
	 * Heartbeat within the last 15 minutes. False is NOT proof of breakage —
	 * a closed browser looks the same — so it is always paired with the
	 * durable timestamp below.
	 */
	online: boolean;
	/**
	 * Newest browser push across every account. The durable answer to "when
	 * did the extension last do anything", surviving a Redis flush.
	 */
	lastBrowserPushAt?: string | null;
	lastBrowserPushAgo: string;
	/**
	 * Highest version any platform's browser report carried, or null when the
	 * extension has never told us (it does not send one today — see the
	 * service README notes in routes/extension-health.ts).
	 */
	reportedVersion?: string | null;
}
export function GetConnectionHealthResponseExtensionFromJSON(json: any): GetConnectionHealthResponseExtension {
	return GetConnectionHealthResponseExtensionFromJSONTyped(json, false);
}
export function GetConnectionHealthResponseExtensionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionHealthResponseExtension {
	if (json == null) return json;
	return {
		'online': json['online'],
		'lastBrowserPushAt': json['lastBrowserPushAt'] ?? undefined,
		'lastBrowserPushAgo': json['lastBrowserPushAgo'],
		'reportedVersion': json['reportedVersion'] ?? undefined,
	};
}
export function GetConnectionHealthResponseExtensionToJSON(value?: GetConnectionHealthResponseExtension | null): any {
	if (value == null) return value;
	return {
		'online': value.online,
		'lastBrowserPushAt': value.lastBrowserPushAt,
		'lastBrowserPushAgo': value.lastBrowserPushAgo,
		'reportedVersion': value.reportedVersion,
	};
}
