export interface CreateVaultLendResponse {
	lendEnabled: boolean;
	minAprBps?: number | null;
}
export function CreateVaultLendResponseFromJSON(json: any): CreateVaultLendResponse {
	return CreateVaultLendResponseFromJSONTyped(json, false);
}
export function CreateVaultLendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultLendResponse {
	if (json == null) return json;
	return {
		'lendEnabled': json['lendEnabled'],
		'minAprBps': json['minAprBps'] ?? undefined,
	};
}
export function CreateVaultLendResponseToJSON(value?: CreateVaultLendResponse | null): any {
	if (value == null) return value;
	return {
		'lendEnabled': value.lendEnabled,
		'minAprBps': value.minAprBps,
	};
}
