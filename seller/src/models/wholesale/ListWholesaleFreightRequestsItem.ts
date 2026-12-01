import { CreateWholesaleFreightRequestAnswerResponseDataLines, CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSON, CreateWholesaleFreightRequestAnswerResponseDataLinesToJSON } from './CreateWholesaleFreightRequestAnswerResponseDataLines.ts';
export interface ListWholesaleFreightRequestsItem {
	buyerName?: string | null;
	id: string;
	createdAt: Date;
	updatedAt: Date;
	status: string;
	note?: string | null;
	sellerUserId: string;
	lines: Array<CreateWholesaleFreightRequestAnswerResponseDataLines>;
	buyerUserId: string;
	shipTo?: { [key: string]: any; } | null;
	sellerNote?: string | null;
	quotedCents?: number | null;
	weightLbs?: number | null;
}
export function ListWholesaleFreightRequestsItemFromJSON(json: any): ListWholesaleFreightRequestsItem {
	return ListWholesaleFreightRequestsItemFromJSONTyped(json, false);
}
export function ListWholesaleFreightRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleFreightRequestsItem {
	if (json == null) return json;
	return {
		'buyerName': json['buyerName'] ?? undefined,
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'status': json['status'],
		'note': json['note'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'lines': ((json['lines'] as Array<any>).map(CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSON)),
		'buyerUserId': json['buyerUserId'],
		'shipTo': json['shipTo'] ?? undefined,
		'sellerNote': json['sellerNote'] ?? undefined,
		'quotedCents': json['quotedCents'] ?? undefined,
		'weightLbs': json['weightLbs'] ?? undefined,
	};
}
export function ListWholesaleFreightRequestsItemToJSON(value?: ListWholesaleFreightRequestsItem | null): any {
	if (value == null) return value;
	return {
		'buyerName': value.buyerName,
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'status': value.status,
		'note': value.note,
		'sellerUserId': value.sellerUserId,
		'lines': ((value.lines as Array<any>).map(CreateWholesaleFreightRequestAnswerResponseDataLinesToJSON)),
		'buyerUserId': value.buyerUserId,
		'shipTo': value.shipTo,
		'sellerNote': value.sellerNote,
		'quotedCents': value.quotedCents,
		'weightLbs': value.weightLbs,
	};
}
