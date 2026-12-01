export interface ListJobAppraisalsItemAnswerList {
	id: string;
	valueCents: number;
	note?: string | null;
	accepted: boolean;
	paid: boolean;
	yours: boolean;
}
export function ListJobAppraisalsItemAnswerListFromJSON(json: any): ListJobAppraisalsItemAnswerList {
	return ListJobAppraisalsItemAnswerListFromJSONTyped(json, false);
}
export function ListJobAppraisalsItemAnswerListFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListJobAppraisalsItemAnswerList {
	if (json == null) return json;
	return {
		'id': json['id'],
		'valueCents': json['valueCents'],
		'note': json['note'] ?? undefined,
		'accepted': json['accepted'],
		'paid': json['paid'],
		'yours': json['yours'],
	};
}
export function ListJobAppraisalsItemAnswerListToJSON(value?: ListJobAppraisalsItemAnswerList | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'valueCents': value.valueCents,
		'note': value.note,
		'accepted': value.accepted,
		'paid': value.paid,
		'yours': value.yours,
	};
}
