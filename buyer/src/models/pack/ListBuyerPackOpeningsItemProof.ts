import { exists } from '../../runtime.ts';
import { ListBuyerPackOpeningsItemProofTierWeights, ListBuyerPackOpeningsItemProofTierWeightsFromJSON, ListBuyerPackOpeningsItemProofTierWeightsToJSON } from './ListBuyerPackOpeningsItemProofTierWeights.ts';
export interface ListBuyerPackOpeningsItemProof {
	serverSeedHash: string;
	serverSeed?: string | null;
	clientSeed: string;
	nonce: number;
	tierItemIds?: Array<string> | null;
	tierWeights?: Array<ListBuyerPackOpeningsItemProofTierWeights> | null;
	tierId?: string | null;
	poolItemId?: string | null;
}
export function ListBuyerPackOpeningsItemProofFromJSON(json: any): ListBuyerPackOpeningsItemProof {
	return ListBuyerPackOpeningsItemProofFromJSONTyped(json, false);
}
export function ListBuyerPackOpeningsItemProofFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPackOpeningsItemProof {
	if (json == null) return json;
	return {
		'serverSeedHash': json['serverSeedHash'],
		'serverSeed': json['serverSeed'] ?? undefined,
		'clientSeed': json['clientSeed'],
		'nonce': json['nonce'],
		'tierItemIds': json['tierItemIds'] ?? undefined,
		'tierWeights': !exists(json, 'tierWeights') ? undefined : (json['tierWeights'] === null ? null : (json['tierWeights'] as Array<any>).map(ListBuyerPackOpeningsItemProofTierWeightsFromJSON)),
		'tierId': json['tierId'] ?? undefined,
		'poolItemId': json['poolItemId'] ?? undefined,
	};
}
export function ListBuyerPackOpeningsItemProofToJSON(value?: ListBuyerPackOpeningsItemProof | null): any {
	if (value == null) return value;
	return {
		'serverSeedHash': value.serverSeedHash,
		'serverSeed': value.serverSeed,
		'clientSeed': value.clientSeed,
		'nonce': value.nonce,
		'tierItemIds': value.tierItemIds,
		'tierWeights': value.tierWeights === undefined ? undefined : (value.tierWeights === null ? null : (value.tierWeights as Array<any>).map(ListBuyerPackOpeningsItemProofTierWeightsToJSON)),
		'tierId': value.tierId,
		'poolItemId': value.poolItemId,
	};
}
