export interface CreateSpatialPropertyLeaseRentResponseData {
	requiresAction?: boolean;
	paymentId?: string;
	clientSecret?: string | null;
	paidThrough?: string;
	waived?: boolean;
	paidCents?: number;
}
export function CreateSpatialPropertyLeaseRentResponseDataFromJSON(json: any): CreateSpatialPropertyLeaseRentResponseData {
	return CreateSpatialPropertyLeaseRentResponseDataFromJSONTyped(json, false);
}
export function CreateSpatialPropertyLeaseRentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyLeaseRentResponseData {
	if (json == null) return json;
	return {
		'requiresAction': json['requiresAction'] ?? undefined,
		'paymentId': json['paymentId'] ?? undefined,
		'clientSecret': json['clientSecret'] ?? undefined,
		'paidThrough': json['paidThrough'] ?? undefined,
		'waived': json['waived'] ?? undefined,
		'paidCents': json['paidCents'] ?? undefined,
	};
}
export function CreateSpatialPropertyLeaseRentResponseDataToJSON(value?: CreateSpatialPropertyLeaseRentResponseData | null): any {
	if (value == null) return value;
	return {
		'requiresAction': value.requiresAction,
		'paymentId': value.paymentId,
		'clientSecret': value.clientSecret,
		'paidThrough': value.paidThrough,
		'waived': value.waived,
		'paidCents': value.paidCents,
	};
}
