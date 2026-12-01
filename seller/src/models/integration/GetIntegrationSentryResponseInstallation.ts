export interface GetIntegrationSentryResponseInstallation {
	id: string;
	orgSlug: string;
	/** installed | disconnected | uninstalled */
	status: string;
	linkedAt?: string | null;
	lastEventAt?: string | null;
	/** The org's integration settings page in Sentry (where it is uninstalled). */
	sentryUrl: string;
}
export function GetIntegrationSentryResponseInstallationFromJSON(json: any): GetIntegrationSentryResponseInstallation {
	return GetIntegrationSentryResponseInstallationFromJSONTyped(json, false);
}
export function GetIntegrationSentryResponseInstallationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSentryResponseInstallation {
	if (json == null) return json;
	return {
		'id': json['id'],
		'orgSlug': json['orgSlug'],
		'status': json['status'],
		'linkedAt': json['linkedAt'] ?? undefined,
		'lastEventAt': json['lastEventAt'] ?? undefined,
		'sentryUrl': json['sentryUrl'],
	};
}
export function GetIntegrationSentryResponseInstallationToJSON(value?: GetIntegrationSentryResponseInstallation | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'orgSlug': value.orgSlug,
		'status': value.status,
		'linkedAt': value.linkedAt,
		'lastEventAt': value.lastEventAt,
		'sentryUrl': value.sentryUrl,
	};
}
