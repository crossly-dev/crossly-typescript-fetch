export interface CreateOrderWhatnotLabelRequest {
	/** Cents of surcharge the seller has agreed to. */
	acceptSurchargeCents?: number;
}
export function CreateOrderWhatnotLabelRequestFromJSON(json: any): CreateOrderWhatnotLabelRequest {
	return CreateOrderWhatnotLabelRequestFromJSONTyped(json, false);
}
export function CreateOrderWhatnotLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderWhatnotLabelRequest {
	if (json == null) return json;
	return {
		'acceptSurchargeCents': json['acceptSurchargeCents'] ?? undefined,
	};
}
export function CreateOrderWhatnotLabelRequestToJSON(value?: CreateOrderWhatnotLabelRequest | null): any {
	if (value == null) return value;
	return {
		'acceptSurchargeCents': value.acceptSurchargeCents,
	};
}
