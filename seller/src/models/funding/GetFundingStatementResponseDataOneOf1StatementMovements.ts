export interface GetFundingStatementResponseDataOneOf1StatementMovements {
	id: string;
	kind: string;
	label: string;
	deltaCents: number;
	memo?: string | null;
	dueAt?: string | null;
	createdAt: string;
}
export function GetFundingStatementResponseDataOneOf1StatementMovementsFromJSON(json: any): GetFundingStatementResponseDataOneOf1StatementMovements {
	return GetFundingStatementResponseDataOneOf1StatementMovementsFromJSONTyped(json, false);
}
export function GetFundingStatementResponseDataOneOf1StatementMovementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingStatementResponseDataOneOf1StatementMovements {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'label': json['label'],
		'deltaCents': json['deltaCents'],
		'memo': json['memo'] ?? undefined,
		'dueAt': json['dueAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetFundingStatementResponseDataOneOf1StatementMovementsToJSON(value?: GetFundingStatementResponseDataOneOf1StatementMovements | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'label': value.label,
		'deltaCents': value.deltaCents,
		'memo': value.memo,
		'dueAt': value.dueAt,
		'createdAt': value.createdAt,
	};
}
