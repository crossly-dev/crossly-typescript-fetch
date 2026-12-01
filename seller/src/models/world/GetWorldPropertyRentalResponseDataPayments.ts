export interface GetWorldPropertyRentalResponseDataPayments {
	id: string;
	cents: number;
	rail: string;
	status: string;
	at: string;
}
export function GetWorldPropertyRentalResponseDataPaymentsFromJSON(json: any): GetWorldPropertyRentalResponseDataPayments {
	return GetWorldPropertyRentalResponseDataPaymentsFromJSONTyped(json, false);
}
export function GetWorldPropertyRentalResponseDataPaymentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponseDataPayments {
	if (json == null) return json;
	return {
		'id': json['id'],
		'cents': json['cents'],
		'rail': json['rail'],
		'status': json['status'],
		'at': json['at'],
	};
}
export function GetWorldPropertyRentalResponseDataPaymentsToJSON(value?: GetWorldPropertyRentalResponseDataPayments | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'cents': value.cents,
		'rail': value.rail,
		'status': value.status,
		'at': value.at,
	};
}
