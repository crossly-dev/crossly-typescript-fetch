export interface ListVaultMarketPriceWidgetsItemSnippets {
	iframe: string;
	script: string;
}
export function ListVaultMarketPriceWidgetsItemSnippetsFromJSON(json: any): ListVaultMarketPriceWidgetsItemSnippets {
	return ListVaultMarketPriceWidgetsItemSnippetsFromJSONTyped(json, false);
}
export function ListVaultMarketPriceWidgetsItemSnippetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPriceWidgetsItemSnippets {
	if (json == null) return json;
	return {
		'iframe': json['iframe'],
		'script': json['script'],
	};
}
export function ListVaultMarketPriceWidgetsItemSnippetsToJSON(value?: ListVaultMarketPriceWidgetsItemSnippets | null): any {
	if (value == null) return value;
	return {
		'iframe': value.iframe,
		'script': value.script,
	};
}
