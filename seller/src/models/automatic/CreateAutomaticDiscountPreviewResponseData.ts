import { CreateAutomaticDiscountPreviewResponseDataLines, CreateAutomaticDiscountPreviewResponseDataLinesFromJSON, CreateAutomaticDiscountPreviewResponseDataLinesToJSON } from './CreateAutomaticDiscountPreviewResponseDataLines.ts';
export interface CreateAutomaticDiscountPreviewResponseData {
	subtotalCents: number;
	discountCents: number;
	totalCents: number;
	lines: Array<CreateAutomaticDiscountPreviewResponseDataLines>;
}
export function CreateAutomaticDiscountPreviewResponseDataFromJSON(json: any): CreateAutomaticDiscountPreviewResponseData {
	return CreateAutomaticDiscountPreviewResponseDataFromJSONTyped(json, false);
}
export function CreateAutomaticDiscountPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewResponseData {
	if (json == null) return json;
	return {
		'subtotalCents': json['subtotalCents'],
		'discountCents': json['discountCents'],
		'totalCents': json['totalCents'],
		'lines': ((json['lines'] as Array<any>).map(CreateAutomaticDiscountPreviewResponseDataLinesFromJSON)),
	};
}
export function CreateAutomaticDiscountPreviewResponseDataToJSON(value?: CreateAutomaticDiscountPreviewResponseData | null): any {
	if (value == null) return value;
	return {
		'subtotalCents': value.subtotalCents,
		'discountCents': value.discountCents,
		'totalCents': value.totalCents,
		'lines': ((value.lines as Array<any>).map(CreateAutomaticDiscountPreviewResponseDataLinesToJSON)),
	};
}
