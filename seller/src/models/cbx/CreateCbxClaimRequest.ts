export interface CreateCbxClaimRequest {
	subjectId: string;
	baseUnits: any | null;
	centsPerToken: number;
	idempotencyKey: string;
	networkCostCents?: number;
}
export function CreateCbxClaimRequestFromJSON(json: any): CreateCbxClaimRequest {
	return CreateCbxClaimRequestFromJSONTyped(json, false);
}
export function CreateCbxClaimRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'baseUnits': json['baseUnits'],
		'centsPerToken': json['centsPerToken'],
		'idempotencyKey': json['idempotencyKey'],
		'networkCostCents': json['networkCostCents'] ?? undefined,
	};
}
export function CreateCbxClaimRequestToJSON(value?: CreateCbxClaimRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'baseUnits': value.baseUnits,
		'centsPerToken': value.centsPerToken,
		'idempotencyKey': value.idempotencyKey,
		'networkCostCents': value.networkCostCents,
	};
}
