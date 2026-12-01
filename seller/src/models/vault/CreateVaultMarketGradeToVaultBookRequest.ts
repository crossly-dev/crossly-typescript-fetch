export interface CreateVaultMarketGradeToVaultBookRequest {
	runId: string;
	declaredValueCents?: number;
	prescreen?: boolean;
	missMode?: CreateVaultMarketGradeToVaultBookRequestMissModeEnum;
}
export enum CreateVaultMarketGradeToVaultBookRequestMissModeEnum {
	Release = 'release',
	RollOver = 'roll_over'
}
export function CreateVaultMarketGradeToVaultBookRequestFromJSON(json: any): CreateVaultMarketGradeToVaultBookRequest {
	return CreateVaultMarketGradeToVaultBookRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketGradeToVaultBookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradeToVaultBookRequest {
	if (json == null) return json;
	return {
		'runId': json['runId'],
		'declaredValueCents': json['declaredValueCents'] ?? undefined,
		'prescreen': json['prescreen'] ?? undefined,
		'missMode': json['missMode'] ?? undefined,
	};
}
export function CreateVaultMarketGradeToVaultBookRequestToJSON(value?: CreateVaultMarketGradeToVaultBookRequest | null): any {
	if (value == null) return value;
	return {
		'runId': value.runId,
		'declaredValueCents': value.declaredValueCents,
		'prescreen': value.prescreen,
		'missMode': value.missMode,
	};
}
