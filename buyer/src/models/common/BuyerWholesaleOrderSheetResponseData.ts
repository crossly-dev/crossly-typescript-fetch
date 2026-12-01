import { BuyerWholesaleOrderSheetResponseDataLines, BuyerWholesaleOrderSheetResponseDataLinesFromJSON, BuyerWholesaleOrderSheetResponseDataLinesToJSON } from './BuyerWholesaleOrderSheetResponseDataLines.ts';
export interface BuyerWholesaleOrderSheetResponseData {
	lines: Array<BuyerWholesaleOrderSheetResponseDataLines>;
	/** Sum of today's priced lines (hidden prices count as 0). */
	subtotalCents: number;
	id: string;
	name: string;
	sellerUserId?: string | null;
	sellerName?: string | null;
	catalogId?: string | null;
	poReference?: string | null;
	note?: string | null;
	lineCount: number;
	unitCount: number;
	createdAt: string;
	updatedAt: string;
}
export function BuyerWholesaleOrderSheetResponseDataFromJSON(json: any): BuyerWholesaleOrderSheetResponseData {
	return BuyerWholesaleOrderSheetResponseDataFromJSONTyped(json, false);
}
export function BuyerWholesaleOrderSheetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleOrderSheetResponseData {
	if (json == null) return json;
	return {
		'lines': ((json['lines'] as Array<any>).map(BuyerWholesaleOrderSheetResponseDataLinesFromJSON)),
		'subtotalCents': json['subtotalCents'],
		'id': json['id'],
		'name': json['name'],
		'sellerUserId': json['sellerUserId'] ?? undefined,
		'sellerName': json['sellerName'] ?? undefined,
		'catalogId': json['catalogId'] ?? undefined,
		'poReference': json['poReference'] ?? undefined,
		'note': json['note'] ?? undefined,
		'lineCount': json['lineCount'],
		'unitCount': json['unitCount'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function BuyerWholesaleOrderSheetResponseDataToJSON(value?: BuyerWholesaleOrderSheetResponseData | null): any {
	if (value == null) return value;
	return {
		'lines': ((value.lines as Array<any>).map(BuyerWholesaleOrderSheetResponseDataLinesToJSON)),
		'subtotalCents': value.subtotalCents,
		'id': value.id,
		'name': value.name,
		'sellerUserId': value.sellerUserId,
		'sellerName': value.sellerName,
		'catalogId': value.catalogId,
		'poReference': value.poReference,
		'note': value.note,
		'lineCount': value.lineCount,
		'unitCount': value.unitCount,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
