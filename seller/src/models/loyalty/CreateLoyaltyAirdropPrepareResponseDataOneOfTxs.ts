export interface CreateLoyaltyAirdropPrepareResponseDataOneOfTxs {
	asset: string;
	transactionBase64: string;
}
export function CreateLoyaltyAirdropPrepareResponseDataOneOfTxsFromJSON(json: any): CreateLoyaltyAirdropPrepareResponseDataOneOfTxs {
	return CreateLoyaltyAirdropPrepareResponseDataOneOfTxsFromJSONTyped(json, false);
}
export function CreateLoyaltyAirdropPrepareResponseDataOneOfTxsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyAirdropPrepareResponseDataOneOfTxs {
	if (json == null) return json;
	return {
		'asset': json['asset'],
		'transactionBase64': json['transactionBase64'],
	};
}
export function CreateLoyaltyAirdropPrepareResponseDataOneOfTxsToJSON(value?: CreateLoyaltyAirdropPrepareResponseDataOneOfTxs | null): any {
	if (value == null) return value;
	return {
		'asset': value.asset,
		'transactionBase64': value.transactionBase64,
	};
}
