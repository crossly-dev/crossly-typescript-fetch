export interface ListCosmAttestationsItem {
	id: string;
	kind: string;
	periodKey: string;
	periodStart: string;
	periodEnd: string;
	merkleRoot: string;
	leafCount: number;
	totalBaseUnits: string;
	computedAt: string;
	anchoredAt?: string | null;
	chainSignature?: string | null;
}
export function ListCosmAttestationsItemFromJSON(json: any): ListCosmAttestationsItem {
	return ListCosmAttestationsItemFromJSONTyped(json, false);
}
export function ListCosmAttestationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmAttestationsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'periodKey': json['periodKey'],
		'periodStart': json['periodStart'],
		'periodEnd': json['periodEnd'],
		'merkleRoot': json['merkleRoot'],
		'leafCount': json['leafCount'],
		'totalBaseUnits': json['totalBaseUnits'],
		'computedAt': json['computedAt'],
		'anchoredAt': json['anchoredAt'] ?? undefined,
		'chainSignature': json['chainSignature'] ?? undefined,
	};
}
export function ListCosmAttestationsItemToJSON(value?: ListCosmAttestationsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'periodKey': value.periodKey,
		'periodStart': value.periodStart,
		'periodEnd': value.periodEnd,
		'merkleRoot': value.merkleRoot,
		'leafCount': value.leafCount,
		'totalBaseUnits': value.totalBaseUnits,
		'computedAt': value.computedAt,
		'anchoredAt': value.anchoredAt,
		'chainSignature': value.chainSignature,
	};
}
