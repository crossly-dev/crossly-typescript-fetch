export interface ListVaultMarketProofOfReserveLeavesItem {
	idx: number;
	leafHash: string;
}
export function ListVaultMarketProofOfReserveLeavesItemFromJSON(json: any): ListVaultMarketProofOfReserveLeavesItem {
	return ListVaultMarketProofOfReserveLeavesItemFromJSONTyped(json, false);
}
export function ListVaultMarketProofOfReserveLeavesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProofOfReserveLeavesItem {
	if (json == null) return json;
	return {
		'idx': json['idx'],
		'leafHash': json['leafHash'],
	};
}
export function ListVaultMarketProofOfReserveLeavesItemToJSON(value?: ListVaultMarketProofOfReserveLeavesItem | null): any {
	if (value == null) return value;
	return {
		'idx': value.idx,
		'leafHash': value.leafHash,
	};
}
