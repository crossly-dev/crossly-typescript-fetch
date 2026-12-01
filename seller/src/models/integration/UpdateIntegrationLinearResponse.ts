import { UpdateIntegrationLinearResponseConnection, UpdateIntegrationLinearResponseConnectionFromJSON, UpdateIntegrationLinearResponseConnectionToJSON } from './UpdateIntegrationLinearResponseConnection.ts';
export interface UpdateIntegrationLinearResponse {
	connection: UpdateIntegrationLinearResponseConnection;
}
export function UpdateIntegrationLinearResponseFromJSON(json: any): UpdateIntegrationLinearResponse {
	return UpdateIntegrationLinearResponseFromJSONTyped(json, false);
}
export function UpdateIntegrationLinearResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationLinearResponse {
	if (json == null) return json;
	return {
		'connection': UpdateIntegrationLinearResponseConnectionFromJSON(json['connection']),
	};
}
export function UpdateIntegrationLinearResponseToJSON(value?: UpdateIntegrationLinearResponse | null): any {
	if (value == null) return value;
	return {
		'connection': UpdateIntegrationLinearResponseConnectionToJSON(value.connection),
	};
}
