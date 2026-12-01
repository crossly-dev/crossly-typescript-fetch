export interface GetWeb3Phygital2ResponseLinkedShipTo {
	name: string;
	line1: string;
	line2?: string | null;
	city: string;
	region?: string | null;
	postalCode: string;
	country: string;
	phone?: string | null;
}
export function GetWeb3Phygital2ResponseLinkedShipToFromJSON(json: any): GetWeb3Phygital2ResponseLinkedShipTo {
	return GetWeb3Phygital2ResponseLinkedShipToFromJSONTyped(json, false);
}
export function GetWeb3Phygital2ResponseLinkedShipToFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3Phygital2ResponseLinkedShipTo {
	if (json == null) return json;
	return {
		'name': json['name'],
		'line1': json['line1'],
		'line2': json['line2'] ?? undefined,
		'city': json['city'],
		'region': json['region'] ?? undefined,
		'postalCode': json['postalCode'],
		'country': json['country'],
		'phone': json['phone'] ?? undefined,
	};
}
export function GetWeb3Phygital2ResponseLinkedShipToToJSON(value?: GetWeb3Phygital2ResponseLinkedShipTo | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'line1': value.line1,
		'line2': value.line2,
		'city': value.city,
		'region': value.region,
		'postalCode': value.postalCode,
		'country': value.country,
		'phone': value.phone,
	};
}
