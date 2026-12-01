export interface CreateCbxAccrualPurchaseResponseData {
	accrualId?: string | null;
	duplicate: boolean;
	cents: number;
	rateBps?: number | null;
	source?: CreateCbxAccrualPurchaseResponseDataSourceEnum;
	maturesAt?: string | null;
	boostBudgetExhausted: boolean;
}
export enum CreateCbxAccrualPurchaseResponseDataSourceEnum {
	Boost = 'boost',
	Tier = 'tier',
	Base = 'base'
}
export function CreateCbxAccrualPurchaseResponseDataFromJSON(json: any): CreateCbxAccrualPurchaseResponseData {
	return CreateCbxAccrualPurchaseResponseDataFromJSONTyped(json, false);
}
export function CreateCbxAccrualPurchaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualPurchaseResponseData {
	if (json == null) return json;
	return {
		'accrualId': json['accrualId'] ?? undefined,
		'duplicate': json['duplicate'],
		'cents': json['cents'],
		'rateBps': json['rateBps'] ?? undefined,
		'source': json['source'] ?? undefined,
		'maturesAt': json['maturesAt'] ?? undefined,
		'boostBudgetExhausted': json['boostBudgetExhausted'],
	};
}
export function CreateCbxAccrualPurchaseResponseDataToJSON(value?: CreateCbxAccrualPurchaseResponseData | null): any {
	if (value == null) return value;
	return {
		'accrualId': value.accrualId,
		'duplicate': value.duplicate,
		'cents': value.cents,
		'rateBps': value.rateBps,
		'source': value.source,
		'maturesAt': value.maturesAt,
		'boostBudgetExhausted': value.boostBudgetExhausted,
	};
}
