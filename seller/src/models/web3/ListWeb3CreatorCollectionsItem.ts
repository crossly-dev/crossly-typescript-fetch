export interface ListWeb3CreatorCollectionsItem {
	chain: string;
	contract: string;
	name?: string | null;
	source: ListWeb3CreatorCollectionsItemSourceEnum;
	launchId?: string | null;
}
export enum ListWeb3CreatorCollectionsItemSourceEnum {
	Launch = 'launch',
	Claim = 'claim'
}
export function ListWeb3CreatorCollectionsItemFromJSON(json: any): ListWeb3CreatorCollectionsItem {
	return ListWeb3CreatorCollectionsItemFromJSONTyped(json, false);
}
export function ListWeb3CreatorCollectionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3CreatorCollectionsItem {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'name': json['name'] ?? undefined,
		'source': json['source'],
		'launchId': json['launchId'] ?? undefined,
	};
}
export function ListWeb3CreatorCollectionsItemToJSON(value?: ListWeb3CreatorCollectionsItem | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'name': value.name,
		'source': value.source,
		'launchId': value.launchId,
	};
}
