export interface GetPrintMailEstimateResponseDataEstimates {
	pieces: number;
	perPieceCents?: number | null;
	totalCents?: number | null;
	basis: string;
	providerQuote: boolean;
	formatId: string;
	formatLabel: string;
}
export function GetPrintMailEstimateResponseDataEstimatesFromJSON(json: any): GetPrintMailEstimateResponseDataEstimates {
	return GetPrintMailEstimateResponseDataEstimatesFromJSONTyped(json, false);
}
export function GetPrintMailEstimateResponseDataEstimatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPrintMailEstimateResponseDataEstimates {
	if (json == null) return json;
	return {
		'pieces': json['pieces'],
		'perPieceCents': json['perPieceCents'] ?? undefined,
		'totalCents': json['totalCents'] ?? undefined,
		'basis': json['basis'],
		'providerQuote': json['providerQuote'],
		'formatId': json['formatId'],
		'formatLabel': json['formatLabel'],
	};
}
export function GetPrintMailEstimateResponseDataEstimatesToJSON(value?: GetPrintMailEstimateResponseDataEstimates | null): any {
	if (value == null) return value;
	return {
		'pieces': value.pieces,
		'perPieceCents': value.perPieceCents,
		'totalCents': value.totalCents,
		'basis': value.basis,
		'providerQuote': value.providerQuote,
		'formatId': value.formatId,
		'formatLabel': value.formatLabel,
	};
}
