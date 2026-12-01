export interface UpdateWholesaleBuyerTermResponseData {
	id: string;
	active: boolean;
	createdAt: Date;
	sellerUserId: string;
	buyerUserId: string;
	netDays: number;
	creditLimitCents?: number | null;
	discountPercentBps: number;
}
export function UpdateWholesaleBuyerTermResponseDataFromJSON(json: any): UpdateWholesaleBuyerTermResponseData {
	return UpdateWholesaleBuyerTermResponseDataFromJSONTyped(json, false);
}
export function UpdateWholesaleBuyerTermResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleBuyerTermResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'active': json['active'],
		'createdAt': (new Date(json['createdAt'])),
		'sellerUserId': json['sellerUserId'],
		'buyerUserId': json['buyerUserId'],
		'netDays': json['netDays'],
		'creditLimitCents': json['creditLimitCents'] ?? undefined,
		'discountPercentBps': json['discountPercentBps'],
	};
}
export function UpdateWholesaleBuyerTermResponseDataToJSON(value?: UpdateWholesaleBuyerTermResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'active': value.active,
		'createdAt': (value.createdAt.toISOString()),
		'sellerUserId': value.sellerUserId,
		'buyerUserId': value.buyerUserId,
		'netDays': value.netDays,
		'creditLimitCents': value.creditLimitCents,
		'discountPercentBps': value.discountPercentBps,
	};
}
