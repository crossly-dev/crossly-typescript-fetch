export interface ListChannelAccountsItemExclusions {
	listingIds: Array<string>;
	categories: Array<string>;
	setIds: Array<string>;
}
export function ListChannelAccountsItemExclusionsFromJSON(json: any): ListChannelAccountsItemExclusions {
	return ListChannelAccountsItemExclusionsFromJSONTyped(json, false);
}
export function ListChannelAccountsItemExclusionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListChannelAccountsItemExclusions {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
		'categories': json['categories'],
		'setIds': json['setIds'],
	};
}
export function ListChannelAccountsItemExclusionsToJSON(value?: ListChannelAccountsItemExclusions | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'categories': value.categories,
		'setIds': value.setIds,
	};
}
