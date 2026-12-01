export interface LiveDestinationResponseData {
	id: string;
	storefrontId: string;
	platform: string;
	label: string;
	rtmpUrl: string;
	/** `••••abcd`: the key itself never leaves the server. */
	streamKeyHint: string;
	enabled: boolean;
	lastTestedAt?: string | null;
	lastTestOk?: boolean | null;
	lastTestError?: string | null;
	createdAt: string;
}
export function LiveDestinationResponseDataFromJSON(json: any): LiveDestinationResponseData {
	return LiveDestinationResponseDataFromJSONTyped(json, false);
}
export function LiveDestinationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): LiveDestinationResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'storefrontId': json['storefrontId'],
		'platform': json['platform'],
		'label': json['label'],
		'rtmpUrl': json['rtmpUrl'],
		'streamKeyHint': json['streamKeyHint'],
		'enabled': json['enabled'],
		'lastTestedAt': json['lastTestedAt'] ?? undefined,
		'lastTestOk': json['lastTestOk'] ?? undefined,
		'lastTestError': json['lastTestError'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function LiveDestinationResponseDataToJSON(value?: LiveDestinationResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'storefrontId': value.storefrontId,
		'platform': value.platform,
		'label': value.label,
		'rtmpUrl': value.rtmpUrl,
		'streamKeyHint': value.streamKeyHint,
		'enabled': value.enabled,
		'lastTestedAt': value.lastTestedAt,
		'lastTestOk': value.lastTestOk,
		'lastTestError': value.lastTestError,
		'createdAt': value.createdAt,
	};
}
