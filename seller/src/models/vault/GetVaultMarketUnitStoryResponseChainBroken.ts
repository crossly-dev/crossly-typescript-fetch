export interface GetVaultMarketUnitStoryResponseChainBroken {
	receiptNo: string;
	seq?: number | null;
}
export function GetVaultMarketUnitStoryResponseChainBrokenFromJSON(json: any): GetVaultMarketUnitStoryResponseChainBroken {
	return GetVaultMarketUnitStoryResponseChainBrokenFromJSONTyped(json, false);
}
export function GetVaultMarketUnitStoryResponseChainBrokenFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseChainBroken {
	if (json == null) return json;
	return {
		'receiptNo': json['receiptNo'],
		'seq': json['seq'] ?? undefined,
	};
}
export function GetVaultMarketUnitStoryResponseChainBrokenToJSON(value?: GetVaultMarketUnitStoryResponseChainBroken | null): any {
	if (value == null) return value;
	return {
		'receiptNo': value.receiptNo,
		'seq': value.seq,
	};
}
