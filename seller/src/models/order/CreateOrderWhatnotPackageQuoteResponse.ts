export interface CreateOrderWhatnotPackageQuoteResponse {
	/** Cents the platform charges for the change; 0 = free. */
	costCents: number;
	/** The platform's refusal of this package, when it gives one. */
	error?: string | null;
}
export function CreateOrderWhatnotPackageQuoteResponseFromJSON(json: any): CreateOrderWhatnotPackageQuoteResponse {
	return CreateOrderWhatnotPackageQuoteResponseFromJSONTyped(json, false);
}
export function CreateOrderWhatnotPackageQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderWhatnotPackageQuoteResponse {
	if (json == null) return json;
	return {
		'costCents': json['costCents'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateOrderWhatnotPackageQuoteResponseToJSON(value?: CreateOrderWhatnotPackageQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'costCents': value.costCents,
		'error': value.error,
	};
}
