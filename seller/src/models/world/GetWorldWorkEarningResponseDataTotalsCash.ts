export interface GetWorldWorkEarningResponseDataTotalsCash {
	paidCents: number;
	pendingCents: number;
	heldCents: number;
}
export function GetWorldWorkEarningResponseDataTotalsCashFromJSON(json: any): GetWorldWorkEarningResponseDataTotalsCash {
	return GetWorldWorkEarningResponseDataTotalsCashFromJSONTyped(json, false);
}
export function GetWorldWorkEarningResponseDataTotalsCashFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkEarningResponseDataTotalsCash {
	if (json == null) return json;
	return {
		'paidCents': json['paidCents'],
		'pendingCents': json['pendingCents'],
		'heldCents': json['heldCents'],
	};
}
export function GetWorldWorkEarningResponseDataTotalsCashToJSON(value?: GetWorldWorkEarningResponseDataTotalsCash | null): any {
	if (value == null) return value;
	return {
		'paidCents': value.paidCents,
		'pendingCents': value.pendingCents,
		'heldCents': value.heldCents,
	};
}
