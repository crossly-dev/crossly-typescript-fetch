export interface CreateGradingRunReserveRequest {
	declaredValueCents: number;
	inventoryItemId?: string | null;
	title?: string | null;
	prescreen?: boolean;
	missMode?: CreateGradingRunReserveRequestMissModeEnum;
	returnMode?: CreateGradingRunReserveRequestReturnModeEnum;
}
export enum CreateGradingRunReserveRequestMissModeEnum {
	Release = 'release',
	RollOver = 'roll_over'
}/**
*/
export enum CreateGradingRunReserveRequestReturnModeEnum {
	Vault = 'vault',
	Return = 'return'
}
export function CreateGradingRunReserveRequestFromJSON(json: any): CreateGradingRunReserveRequest {
	return CreateGradingRunReserveRequestFromJSONTyped(json, false);
}
export function CreateGradingRunReserveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGradingRunReserveRequest {
	if (json == null) return json;
	return {
		'declaredValueCents': json['declaredValueCents'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'prescreen': json['prescreen'] ?? undefined,
		'missMode': json['missMode'] ?? undefined,
		'returnMode': json['returnMode'] ?? undefined,
	};
}
export function CreateGradingRunReserveRequestToJSON(value?: CreateGradingRunReserveRequest | null): any {
	if (value == null) return value;
	return {
		'declaredValueCents': value.declaredValueCents,
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'prescreen': value.prescreen,
		'missMode': value.missMode,
		'returnMode': value.returnMode,
	};
}
