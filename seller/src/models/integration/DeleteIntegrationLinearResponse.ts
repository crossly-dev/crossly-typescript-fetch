export interface DeleteIntegrationLinearResponse {
	disconnected: boolean;
	revokedAtLinear: boolean;
}
export function DeleteIntegrationLinearResponseFromJSON(json: any): DeleteIntegrationLinearResponse {
	return DeleteIntegrationLinearResponseFromJSONTyped(json, false);
}
export function DeleteIntegrationLinearResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteIntegrationLinearResponse {
	if (json == null) return json;
	return {
		'disconnected': json['disconnected'],
		'revokedAtLinear': json['revokedAtLinear'],
	};
}
export function DeleteIntegrationLinearResponseToJSON(value?: DeleteIntegrationLinearResponse | null): any {
	if (value == null) return value;
	return {
		'disconnected': value.disconnected,
		'revokedAtLinear': value.revokedAtLinear,
	};
}
