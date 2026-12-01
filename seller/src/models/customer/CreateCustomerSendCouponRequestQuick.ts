export interface CreateCustomerSendCouponRequestQuick {
	pct: number;
	expiresDays?: number;
}
export function CreateCustomerSendCouponRequestQuickFromJSON(json: any): CreateCustomerSendCouponRequestQuick {
	return CreateCustomerSendCouponRequestQuickFromJSONTyped(json, false);
}
export function CreateCustomerSendCouponRequestQuickFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerSendCouponRequestQuick {
	if (json == null) return json;
	return {
		'pct': json['pct'],
		'expiresDays': json['expiresDays'] ?? undefined,
	};
}
export function CreateCustomerSendCouponRequestQuickToJSON(value?: CreateCustomerSendCouponRequestQuick | null): any {
	if (value == null) return value;
	return {
		'pct': value.pct,
		'expiresDays': value.expiresDays,
	};
}
