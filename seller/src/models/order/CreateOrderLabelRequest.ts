export interface CreateOrderLabelRequest {
	rateId: string;
	weightOz?: number;
	labelSize?: CreateOrderLabelRequestLabelSizeEnum;
	acceptDrift?: boolean;
	allowSecondLabel?: boolean;
}
export enum CreateOrderLabelRequestLabelSizeEnum {
	_4x6 = '4x6',
	Letter = 'letter'
}
export function CreateOrderLabelRequestFromJSON(json: any): CreateOrderLabelRequest {
	return CreateOrderLabelRequestFromJSONTyped(json, false);
}
export function CreateOrderLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelRequest {
	if (json == null) return json;
	return {
		'rateId': json['rateId'],
		'weightOz': json['weightOz'] ?? undefined,
		'labelSize': json['labelSize'] ?? undefined,
		'acceptDrift': json['acceptDrift'] ?? undefined,
		'allowSecondLabel': json['allowSecondLabel'] ?? undefined,
	};
}
export function CreateOrderLabelRequestToJSON(value?: CreateOrderLabelRequest | null): any {
	if (value == null) return value;
	return {
		'rateId': value.rateId,
		'weightOz': value.weightOz,
		'labelSize': value.labelSize,
		'acceptDrift': value.acceptDrift,
		'allowSecondLabel': value.allowSecondLabel,
	};
}
