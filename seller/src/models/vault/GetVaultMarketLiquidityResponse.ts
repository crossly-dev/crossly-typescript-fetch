import { GetVaultMarketLiquidityResponseComponents, GetVaultMarketLiquidityResponseComponentsFromJSON, GetVaultMarketLiquidityResponseComponentsToJSON } from './GetVaultMarketLiquidityResponseComponents.ts';
export interface GetVaultMarketLiquidityResponse {
	label: string;
	derived: boolean;
	insufficient: boolean;
	reason?: string | null;
	score?: number | null;
	bucket?: GetVaultMarketLiquidityResponseBucketEnum;
	/** 'category' when ranked within the key's category, 'all' when against every key. */
	peerGroup: GetVaultMarketLiquidityResponsePeerGroupEnum;
	peers: number;
	components: Array<GetVaultMarketLiquidityResponseComponents>;
	twoSidedHours: number;
	methodVersion: number;
	bookKey: string;
	categorySlug?: string | null;
	asOf: string;
}
export enum GetVaultMarketLiquidityResponseBucketEnum {
	Mid = 'mid',
	Low = 'low',
	High = 'high'
}/**
*/
export enum GetVaultMarketLiquidityResponsePeerGroupEnum {
	All = 'all',
	Category = 'category'
}
export function GetVaultMarketLiquidityResponseFromJSON(json: any): GetVaultMarketLiquidityResponse {
	return GetVaultMarketLiquidityResponseFromJSONTyped(json, false);
}
export function GetVaultMarketLiquidityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLiquidityResponse {
	if (json == null) return json;
	return {
		'label': json['label'],
		'derived': json['derived'],
		'insufficient': json['insufficient'],
		'reason': json['reason'] ?? undefined,
		'score': json['score'] ?? undefined,
		'bucket': json['bucket'] ?? undefined,
		'peerGroup': json['peerGroup'],
		'peers': json['peers'],
		'components': ((json['components'] as Array<any>).map(GetVaultMarketLiquidityResponseComponentsFromJSON)),
		'twoSidedHours': json['twoSidedHours'],
		'methodVersion': json['methodVersion'],
		'bookKey': json['bookKey'],
		'categorySlug': json['categorySlug'] ?? undefined,
		'asOf': json['asOf'],
	};
}
export function GetVaultMarketLiquidityResponseToJSON(value?: GetVaultMarketLiquidityResponse | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'derived': value.derived,
		'insufficient': value.insufficient,
		'reason': value.reason,
		'score': value.score,
		'bucket': value.bucket,
		'peerGroup': value.peerGroup,
		'peers': value.peers,
		'components': ((value.components as Array<any>).map(GetVaultMarketLiquidityResponseComponentsToJSON)),
		'twoSidedHours': value.twoSidedHours,
		'methodVersion': value.methodVersion,
		'bookKey': value.bookKey,
		'categorySlug': value.categorySlug,
		'asOf': value.asOf,
	};
}
