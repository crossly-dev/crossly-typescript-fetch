import { exists } from '../../runtime.ts';
import { GetIntegrationSentryResponseInstallation, GetIntegrationSentryResponseInstallationFromJSON, GetIntegrationSentryResponseInstallationToJSON } from './GetIntegrationSentryResponseInstallation.ts';
export interface GetIntegrationSentryResponse {
	configured: boolean;
	/** Sentry's install page for the published app; null when SENTRY_APP_SLUG is unset. */
	installUrl?: string | null;
	installation?: GetIntegrationSentryResponseInstallation | null;
	linkedIssues: number;
}
export function GetIntegrationSentryResponseFromJSON(json: any): GetIntegrationSentryResponse {
	return GetIntegrationSentryResponseFromJSONTyped(json, false);
}
export function GetIntegrationSentryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSentryResponse {
	if (json == null) return json;
	return {
		'configured': json['configured'],
		'installUrl': json['installUrl'] ?? undefined,
		'installation': !exists(json, 'installation') ? undefined : GetIntegrationSentryResponseInstallationFromJSON(json['installation']),
		'linkedIssues': json['linkedIssues'],
	};
}
export function GetIntegrationSentryResponseToJSON(value?: GetIntegrationSentryResponse | null): any {
	if (value == null) return value;
	return {
		'configured': value.configured,
		'installUrl': value.installUrl,
		'installation': GetIntegrationSentryResponseInstallationToJSON(value.installation),
		'linkedIssues': value.linkedIssues,
	};
}
