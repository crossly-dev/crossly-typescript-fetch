export interface CreateOrderWhatnotPackageRequest {
	weightOz: number;
	lengthIn?: number;
	widthIn?: number;
	heightIn?: number;
	/** Cents the seller has agreed Whatnot may charge for this change. */
	acceptCostCents?: number;
}
export function CreateOrderWhatnotPackageRequestFromJSON(json: any): CreateOrderWhatnotPackageRequest {
	return CreateOrderWhatnotPackageRequestFromJSONTyped(json, false);
}
export function CreateOrderWhatnotPackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderWhatnotPackageRequest {
	if (json == null) return json;
	return {
		'weightOz': json['weightOz'],
		'lengthIn': json['lengthIn'] ?? undefined,
		'widthIn': json['widthIn'] ?? undefined,
		'heightIn': json['heightIn'] ?? undefined,
		'acceptCostCents': json['acceptCostCents'] ?? undefined,
	};
}
export function CreateOrderWhatnotPackageRequestToJSON(value?: CreateOrderWhatnotPackageRequest | null): any {
	if (value == null) return value;
	return {
		'weightOz': value.weightOz,
		'lengthIn': value.lengthIn,
		'widthIn': value.widthIn,
		'heightIn': value.heightIn,
		'acceptCostCents': value.acceptCostCents,
	};
}
