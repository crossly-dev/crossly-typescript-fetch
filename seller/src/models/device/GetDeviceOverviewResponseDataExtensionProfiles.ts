export interface GetDeviceOverviewResponseDataExtensionProfiles {
	/** A random id the extension minted for this profile on first run (never a fingerprint). */
	id: string;
	/** chrome | edge | brave | opera | firefox | other. */
	browser: string;
	/** The build it runs (manifest version), or null when it predates the header. */
	version?: string | null;
	lastSeenAt: string;
}
export function GetDeviceOverviewResponseDataExtensionProfilesFromJSON(json: any): GetDeviceOverviewResponseDataExtensionProfiles {
	return GetDeviceOverviewResponseDataExtensionProfilesFromJSONTyped(json, false);
}
export function GetDeviceOverviewResponseDataExtensionProfilesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataExtensionProfiles {
	if (json == null) return json;
	return {
		'id': json['id'],
		'browser': json['browser'],
		'version': json['version'] ?? undefined,
		'lastSeenAt': json['lastSeenAt'],
	};
}
export function GetDeviceOverviewResponseDataExtensionProfilesToJSON(value?: GetDeviceOverviewResponseDataExtensionProfiles | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'browser': value.browser,
		'version': value.version,
		'lastSeenAt': value.lastSeenAt,
	};
}
