export interface CreateFundingPayVaultFeeResponseData {
	feeCents: number;
	earlyWithdrawCents: number;
	ok: boolean;
}
export function CreateFundingPayVaultFeeResponseDataFromJSON(json: any): CreateFundingPayVaultFeeResponseData {
	return CreateFundingPayVaultFeeResponseDataFromJSONTyped(json, false);
}
export function CreateFundingPayVaultFeeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayVaultFeeResponseData {
	if (json == null) return json;
	return {
		'feeCents': json['feeCents'],
		'earlyWithdrawCents': json['earlyWithdrawCents'],
		'ok': json['ok'],
	};
}
export function CreateFundingPayVaultFeeResponseDataToJSON(value?: CreateFundingPayVaultFeeResponseData | null): any {
	if (value == null) return value;
	return {
		'feeCents': value.feeCents,
		'earlyWithdrawCents': value.earlyWithdrawCents,
		'ok': value.ok,
	};
}
