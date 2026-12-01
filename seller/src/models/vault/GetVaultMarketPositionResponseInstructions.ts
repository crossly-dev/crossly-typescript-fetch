export interface GetVaultMarketPositionResponseInstructions {
	id: string;
	kind: string;
	status: string;
	ref?: string | null;
	error?: string | null;
	createdAt: Date;
}
export function GetVaultMarketPositionResponseInstructionsFromJSON(json: any): GetVaultMarketPositionResponseInstructions {
	return GetVaultMarketPositionResponseInstructionsFromJSONTyped(json, false);
}
export function GetVaultMarketPositionResponseInstructionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionResponseInstructions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'status': json['status'],
		'ref': json['ref'] ?? undefined,
		'error': json['error'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function GetVaultMarketPositionResponseInstructionsToJSON(value?: GetVaultMarketPositionResponseInstructions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'status': value.status,
		'ref': value.ref,
		'error': value.error,
		'createdAt': (value.createdAt.toISOString()),
	};
}
