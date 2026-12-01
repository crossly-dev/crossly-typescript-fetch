import { ListBuyerPackOpeningsItemProof, ListBuyerPackOpeningsItemProofFromJSON, ListBuyerPackOpeningsItemProofToJSON } from './ListBuyerPackOpeningsItemProof.ts';
export interface ListBuyerPackOpeningsItem {
	id: string;
	packTitle: string;
	packSlug: string;
	status: string;
	priceCents: number;
	valueCents?: number | null;
	buybackCents?: number | null;
	itemTitle?: string | null;
	imageUrl?: string | null;
	tierName?: string | null;
	vaultItemId?: string | null;
	openedAt?: string | null;
	proof: ListBuyerPackOpeningsItemProof;
}
export function ListBuyerPackOpeningsItemFromJSON(json: any): ListBuyerPackOpeningsItem {
	return ListBuyerPackOpeningsItemFromJSONTyped(json, false);
}
export function ListBuyerPackOpeningsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPackOpeningsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'packTitle': json['packTitle'],
		'packSlug': json['packSlug'],
		'status': json['status'],
		'priceCents': json['priceCents'],
		'valueCents': json['valueCents'] ?? undefined,
		'buybackCents': json['buybackCents'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'tierName': json['tierName'] ?? undefined,
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'openedAt': json['openedAt'] ?? undefined,
		'proof': ListBuyerPackOpeningsItemProofFromJSON(json['proof']),
	};
}
export function ListBuyerPackOpeningsItemToJSON(value?: ListBuyerPackOpeningsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'packTitle': value.packTitle,
		'packSlug': value.packSlug,
		'status': value.status,
		'priceCents': value.priceCents,
		'valueCents': value.valueCents,
		'buybackCents': value.buybackCents,
		'itemTitle': value.itemTitle,
		'imageUrl': value.imageUrl,
		'tierName': value.tierName,
		'vaultItemId': value.vaultItemId,
		'openedAt': value.openedAt,
		'proof': ListBuyerPackOpeningsItemProofToJSON(value.proof),
	};
}
