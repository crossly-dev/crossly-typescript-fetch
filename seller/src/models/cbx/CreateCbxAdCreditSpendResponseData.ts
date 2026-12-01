export interface CreateCbxAdCreditSpendResponseData {
	spentCents: number;
	shortfallCents: number;
	balanceCents: number;
	poolBaseUnits: string;
	duplicate: boolean;
}
export function CreateCbxAdCreditSpendResponseDataFromJSON(json: any): CreateCbxAdCreditSpendResponseData {
	return CreateCbxAdCreditSpendResponseDataFromJSONTyped(json, false);
}
export function CreateCbxAdCreditSpendResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditSpendResponseData {
	if (json == null) return json;
	return {
		'spentCents': json['spentCents'],
		'shortfallCents': json['shortfallCents'],
		'balanceCents': json['balanceCents'],
		'poolBaseUnits': json['poolBaseUnits'],
		'duplicate': json['duplicate'],
	};
}
export function CreateCbxAdCreditSpendResponseDataToJSON(value?: CreateCbxAdCreditSpendResponseData | null): any {
	if (value == null) return value;
	return {
		'spentCents': value.spentCents,
		'shortfallCents': value.shortfallCents,
		'balanceCents': value.balanceCents,
		'poolBaseUnits': value.poolBaseUnits,
		'duplicate': value.duplicate,
	};
}
