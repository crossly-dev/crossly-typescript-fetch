import { GetIntegrationSlackResponseInstallations, GetIntegrationSlackResponseInstallationsFromJSON, GetIntegrationSlackResponseInstallationsToJSON } from './GetIntegrationSlackResponseInstallations.ts';
export interface UpdateIntegrationSlackResponse {
	installation: GetIntegrationSlackResponseInstallations;
}
export function UpdateIntegrationSlackResponseFromJSON(json: any): UpdateIntegrationSlackResponse {
	return UpdateIntegrationSlackResponseFromJSONTyped(json, false);
}
export function UpdateIntegrationSlackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationSlackResponse {
	if (json == null) return json;
	return {
		'installation': GetIntegrationSlackResponseInstallationsFromJSON(json['installation']),
	};
}
export function UpdateIntegrationSlackResponseToJSON(value?: UpdateIntegrationSlackResponse | null): any {
	if (value == null) return value;
	return {
		'installation': GetIntegrationSlackResponseInstallationsToJSON(value.installation),
	};
}
