export interface UpdateBook1099kRequest {
	year: number;
	platform: string;
	grossReportedCents: number;
	transactionsReported?: number | null;
	notes?: string | null;
}
export function UpdateBook1099kRequestFromJSON(json: any): UpdateBook1099kRequest {
	return UpdateBook1099kRequestFromJSONTyped(json, false);
}
export function UpdateBook1099kRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBook1099kRequest {
	if (json == null) return json;
	return {
		'year': json['year'],
		'platform': json['platform'],
		'grossReportedCents': json['grossReportedCents'],
		'transactionsReported': json['transactionsReported'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function UpdateBook1099kRequestToJSON(value?: UpdateBook1099kRequest | null): any {
	if (value == null) return value;
	return {
		'year': value.year,
		'platform': value.platform,
		'grossReportedCents': value.grossReportedCents,
		'transactionsReported': value.transactionsReported,
		'notes': value.notes,
	};
}
