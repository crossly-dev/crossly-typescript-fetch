export interface ListVaultMarketShareCardsItemLinks {
	page: string;
	image: string;
	unfurl: string;
	target?: string | null;
}
export function ListVaultMarketShareCardsItemLinksFromJSON(json: any): ListVaultMarketShareCardsItemLinks {
	return ListVaultMarketShareCardsItemLinksFromJSONTyped(json, false);
}
export function ListVaultMarketShareCardsItemLinksFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemLinks {
	if (json == null) return json;
	return {
		'page': json['page'],
		'image': json['image'],
		'unfurl': json['unfurl'],
		'target': json['target'] ?? undefined,
	};
}
export function ListVaultMarketShareCardsItemLinksToJSON(value?: ListVaultMarketShareCardsItemLinks | null): any {
	if (value == null) return value;
	return {
		'page': value.page,
		'image': value.image,
		'unfurl': value.unfurl,
		'target': value.target,
	};
}
