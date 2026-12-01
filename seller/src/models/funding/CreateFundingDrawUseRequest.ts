export interface CreateFundingDrawUseRequest {
	cents: number;
	use: CreateFundingDrawUseRequestUseEnum;
	acceptedAprBps: number;
	idempotencyKey: string;
	counterpartyUserId?: string;
	forMemberUserId?: string;
	note?: string;
}
export enum CreateFundingDrawUseRequestUseEnum {
	Ads = 'ads',
	WholesaleOnCrossly = 'wholesale_on_crossly',
	VerifiedWholesaler = 'verified_wholesaler',
	ShippingLabels = 'shipping_labels',
	CrosslyFees = 'crossly_fees',
	VaultFees = 'vault_fees'
}
export function CreateFundingDrawUseRequestFromJSON(json: any): CreateFundingDrawUseRequest {
	return CreateFundingDrawUseRequestFromJSONTyped(json, false);
}
export function CreateFundingDrawUseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawUseRequest {
	if (json == null) return json;
	return {
		'cents': json['cents'],
		'use': json['use'],
		'acceptedAprBps': json['acceptedAprBps'],
		'idempotencyKey': json['idempotencyKey'],
		'counterpartyUserId': json['counterpartyUserId'] ?? undefined,
		'forMemberUserId': json['forMemberUserId'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function CreateFundingDrawUseRequestToJSON(value?: CreateFundingDrawUseRequest | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'use': value.use,
		'acceptedAprBps': value.acceptedAprBps,
		'idempotencyKey': value.idempotencyKey,
		'counterpartyUserId': value.counterpartyUserId,
		'forMemberUserId': value.forMemberUserId,
		'note': value.note,
	};
}
