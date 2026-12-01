export interface GetDiscountCodeShareResponseData {
	code: string;
	url: string;
	storeSlug?: string | null;
	qrDataUrl: string;
}
export function GetDiscountCodeShareResponseDataFromJSON(json: any): GetDiscountCodeShareResponseData {
	return GetDiscountCodeShareResponseDataFromJSONTyped(json, false);
}
export function GetDiscountCodeShareResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountCodeShareResponseData {
	if (json == null) return json;
	return {
		'code': json['code'],
		'url': json['url'],
		'storeSlug': json['storeSlug'] ?? undefined,
		'qrDataUrl': json['qrDataUrl'],
	};
}
export function GetDiscountCodeShareResponseDataToJSON(value?: GetDiscountCodeShareResponseData | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'url': value.url,
		'storeSlug': value.storeSlug,
		'qrDataUrl': value.qrDataUrl,
	};
}
