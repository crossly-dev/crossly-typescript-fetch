export interface CreateOrderPackScanResponseOneOf1Expected {
	title: string;
	sku?: string | null;
}
export function CreateOrderPackScanResponseOneOf1ExpectedFromJSON(json: any): CreateOrderPackScanResponseOneOf1Expected {
	return CreateOrderPackScanResponseOneOf1ExpectedFromJSONTyped(json, false);
}
export function CreateOrderPackScanResponseOneOf1ExpectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPackScanResponseOneOf1Expected {
	if (json == null) return json;
	return {
		'title': json['title'],
		'sku': json['sku'] ?? undefined,
	};
}
export function CreateOrderPackScanResponseOneOf1ExpectedToJSON(value?: CreateOrderPackScanResponseOneOf1Expected | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'sku': value.sku,
	};
}
