export interface GetWeb3BrowseResponseCategories {
	key: GetWeb3BrowseResponseCategoriesKeyEnum;
	label: string;
	count: number;
}
export enum GetWeb3BrowseResponseCategoriesKeyEnum {
	Pfps = 'pfps',
	Art = 'art',
	Gaming = 'gaming',
	Memberships = 'memberships',
	Music = 'music',
	Photography = 'photography',
	SportsCollectibles = 'sports-collectibles',
	PhysicalCollectibles = 'physical-collectibles',
	VirtualWorlds = 'virtual-worlds',
	Domains = 'domains'
}
export function GetWeb3BrowseResponseCategoriesFromJSON(json: any): GetWeb3BrowseResponseCategories {
	return GetWeb3BrowseResponseCategoriesFromJSONTyped(json, false);
}
export function GetWeb3BrowseResponseCategoriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BrowseResponseCategories {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'count': json['count'],
	};
}
export function GetWeb3BrowseResponseCategoriesToJSON(value?: GetWeb3BrowseResponseCategories | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'count': value.count,
	};
}
