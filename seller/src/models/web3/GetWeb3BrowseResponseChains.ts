export interface GetWeb3BrowseResponseChains {
	key: GetWeb3BrowseResponseChainsKeyEnum;
	label: string;
	count: number;
}
export enum GetWeb3BrowseResponseChainsKeyEnum {
	Ethereum = 'ethereum',
	Base = 'base',
	Polygon = 'polygon',
	Arbitrum = 'arbitrum',
	Optimism = 'optimism',
	Solana = 'solana'
}
export function GetWeb3BrowseResponseChainsFromJSON(json: any): GetWeb3BrowseResponseChains {
	return GetWeb3BrowseResponseChainsFromJSONTyped(json, false);
}
export function GetWeb3BrowseResponseChainsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BrowseResponseChains {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'count': json['count'],
	};
}
export function GetWeb3BrowseResponseChainsToJSON(value?: GetWeb3BrowseResponseChains | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'count': value.count,
	};
}
