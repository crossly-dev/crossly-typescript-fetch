export interface GetVaultMarketOptionChainResponseUnderlying {
	kind: GetVaultMarketOptionChainResponseUnderlyingKindEnum;
	ref: string;
	name: string;
	code: string;
	spotCents?: number | null;
	spotAsOf?: string | null;
	spotQuality: string;
	spotSource: GetVaultMarketOptionChainResponseUnderlyingSpotSourceEnum;
}
export enum GetVaultMarketOptionChainResponseUnderlyingKindEnum {
	Key = 'key',
	Share = 'share',
	Index = 'index'
}/**
*/
export enum GetVaultMarketOptionChainResponseUnderlyingSpotSourceEnum {
	IndexClose = 'index_close',
	Mark = 'mark',
	ShareVwap = 'share_vwap'
}
export function GetVaultMarketOptionChainResponseUnderlyingFromJSON(json: any): GetVaultMarketOptionChainResponseUnderlying {
	return GetVaultMarketOptionChainResponseUnderlyingFromJSONTyped(json, false);
}
export function GetVaultMarketOptionChainResponseUnderlyingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionChainResponseUnderlying {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'ref': json['ref'],
		'name': json['name'],
		'code': json['code'],
		'spotCents': json['spotCents'] ?? undefined,
		'spotAsOf': json['spotAsOf'] ?? undefined,
		'spotQuality': json['spotQuality'],
		'spotSource': json['spotSource'],
	};
}
export function GetVaultMarketOptionChainResponseUnderlyingToJSON(value?: GetVaultMarketOptionChainResponseUnderlying | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'ref': value.ref,
		'name': value.name,
		'code': value.code,
		'spotCents': value.spotCents,
		'spotAsOf': value.spotAsOf,
		'spotQuality': value.spotQuality,
		'spotSource': value.spotSource,
	};
}
