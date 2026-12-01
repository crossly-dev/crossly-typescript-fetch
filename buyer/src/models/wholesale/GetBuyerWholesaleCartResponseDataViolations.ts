export interface GetBuyerWholesaleCartResponseDataViolations {
	code: GetBuyerWholesaleCartResponseDataViolationsCodeEnum;
	message: string;
	lineId?: string | null;
	sellerUserId?: string | null;
	/** What would satisfy the rule: the quantity / amount the buyer needs. */
	required?: number | null;
	actual?: number | null;
}
export enum GetBuyerWholesaleCartResponseDataViolationsCodeEnum {
	OrderMin = 'trade_order_min',
	Moq = 'trade_moq',
	CasePack = 'trade_case_pack',
	MaxPerOrder = 'trade_max_per_order',
	VerifiedOnly = 'trade_verified_only',
	NotApproved = 'trade_not_approved',
	Backorder = 'trade_backorder'
}
export function GetBuyerWholesaleCartResponseDataViolationsFromJSON(json: any): GetBuyerWholesaleCartResponseDataViolations {
	return GetBuyerWholesaleCartResponseDataViolationsFromJSONTyped(json, false);
}
export function GetBuyerWholesaleCartResponseDataViolationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponseDataViolations {
	if (json == null) return json;
	return {
		'code': json['code'],
		'message': json['message'],
		'lineId': json['lineId'] ?? undefined,
		'sellerUserId': json['sellerUserId'] ?? undefined,
		'required': json['required'] ?? undefined,
		'actual': json['actual'] ?? undefined,
	};
}
export function GetBuyerWholesaleCartResponseDataViolationsToJSON(value?: GetBuyerWholesaleCartResponseDataViolations | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'message': value.message,
		'lineId': value.lineId,
		'sellerUserId': value.sellerUserId,
		'required': value.required,
		'actual': value.actual,
	};
}
