export interface ListProductFeedsItemSettingsShipping {
	/** ISO 3166-1 alpha-2. */
	country: string;
	region?: string | null;
	service?: string | null;
	/** In the feed's currency. */
	price: number;
}
export function ListProductFeedsItemSettingsShippingFromJSON(json: any): ListProductFeedsItemSettingsShipping {
	return ListProductFeedsItemSettingsShippingFromJSONTyped(json, false);
}
export function ListProductFeedsItemSettingsShippingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemSettingsShipping {
	if (json == null) return json;
	return {
		'country': json['country'],
		'region': json['region'] ?? undefined,
		'service': json['service'] ?? undefined,
		'price': json['price'],
	};
}
export function ListProductFeedsItemSettingsShippingToJSON(value?: ListProductFeedsItemSettingsShipping | null): any {
	if (value == null) return value;
	return {
		'country': value.country,
		'region': value.region,
		'service': value.service,
		'price': value.price,
	};
}
