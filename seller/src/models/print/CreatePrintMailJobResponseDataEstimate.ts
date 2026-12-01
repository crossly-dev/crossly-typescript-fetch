export interface CreatePrintMailJobResponseDataEstimate {
	pieces: number;
	perPieceCents?: number | null;
	totalCents?: number | null;
	basis: string;
	providerQuote: boolean;
}
export function CreatePrintMailJobResponseDataEstimateFromJSON(json: any): CreatePrintMailJobResponseDataEstimate {
	return CreatePrintMailJobResponseDataEstimateFromJSONTyped(json, false);
}
export function CreatePrintMailJobResponseDataEstimateFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobResponseDataEstimate {
	if (json == null) return json;
	return {
		'pieces': json['pieces'],
		'perPieceCents': json['perPieceCents'] ?? undefined,
		'totalCents': json['totalCents'] ?? undefined,
		'basis': json['basis'],
		'providerQuote': json['providerQuote'],
	};
}
export function CreatePrintMailJobResponseDataEstimateToJSON(value?: CreatePrintMailJobResponseDataEstimate | null): any {
	if (value == null) return value;
	return {
		'pieces': value.pieces,
		'perPieceCents': value.perPieceCents,
		'totalCents': value.totalCents,
		'basis': value.basis,
		'providerQuote': value.providerQuote,
	};
}
