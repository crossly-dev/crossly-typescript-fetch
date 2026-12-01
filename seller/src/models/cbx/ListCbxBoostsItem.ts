export interface ListCbxBoostsItem {
	id: string;
	name: string;
	targetKind: string;
	targetValue?: string | null;
	boostedRateBps: number;
	budgetCents: number;
	spentCents: number;
	remainingCents: number;
	startsAt: string;
	endsAt: string;
	status: string;
}
export function ListCbxBoostsItemFromJSON(json: any): ListCbxBoostsItem {
	return ListCbxBoostsItemFromJSONTyped(json, false);
}
export function ListCbxBoostsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxBoostsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'targetKind': json['targetKind'],
		'targetValue': json['targetValue'] ?? undefined,
		'boostedRateBps': json['boostedRateBps'],
		'budgetCents': json['budgetCents'],
		'spentCents': json['spentCents'],
		'remainingCents': json['remainingCents'],
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
		'status': json['status'],
	};
}
export function ListCbxBoostsItemToJSON(value?: ListCbxBoostsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'targetKind': value.targetKind,
		'targetValue': value.targetValue,
		'boostedRateBps': value.boostedRateBps,
		'budgetCents': value.budgetCents,
		'spentCents': value.spentCents,
		'remainingCents': value.remainingCents,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'status': value.status,
	};
}
