export interface ListVaultMarketPriceWidgetsItemFrame {
	width: number;
	height: number;
}
export function ListVaultMarketPriceWidgetsItemFrameFromJSON(json: any): ListVaultMarketPriceWidgetsItemFrame {
	return ListVaultMarketPriceWidgetsItemFrameFromJSONTyped(json, false);
}
export function ListVaultMarketPriceWidgetsItemFrameFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPriceWidgetsItemFrame {
	if (json == null) return json;
	return {
		'width': json['width'],
		'height': json['height'],
	};
}
export function ListVaultMarketPriceWidgetsItemFrameToJSON(value?: ListVaultMarketPriceWidgetsItemFrame | null): any {
	if (value == null) return value;
	return {
		'width': value.width,
		'height': value.height,
	};
}
