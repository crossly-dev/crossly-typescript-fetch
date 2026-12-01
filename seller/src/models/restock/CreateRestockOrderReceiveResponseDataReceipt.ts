export interface CreateRestockOrderReceiveResponseDataReceipt {
	id: string;
	units: number;
	landedCents: number;
	note?: string | null;
	lines: Array<{ [key: string]: any; }>;
	createdAt: string;
}
export function CreateRestockOrderReceiveResponseDataReceiptFromJSON(json: any): CreateRestockOrderReceiveResponseDataReceipt {
	return CreateRestockOrderReceiveResponseDataReceiptFromJSONTyped(json, false);
}
export function CreateRestockOrderReceiveResponseDataReceiptFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderReceiveResponseDataReceipt {
	if (json == null) return json;
	return {
		'id': json['id'],
		'units': json['units'],
		'landedCents': json['landedCents'],
		'note': json['note'] ?? undefined,
		'lines': json['lines'],
		'createdAt': json['createdAt'],
	};
}
export function CreateRestockOrderReceiveResponseDataReceiptToJSON(value?: CreateRestockOrderReceiveResponseDataReceipt | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'units': value.units,
		'landedCents': value.landedCents,
		'note': value.note,
		'lines': value.lines,
		'createdAt': value.createdAt,
	};
}
