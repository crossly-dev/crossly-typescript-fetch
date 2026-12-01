import { CreateBuyerWholesaleFreightRequestResponseDataLines, CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSON, CreateBuyerWholesaleFreightRequestResponseDataLinesToJSON } from './CreateBuyerWholesaleFreightRequestResponseDataLines.ts';
export interface CreateBuyerWholesaleFreightRequestResponseData {
	id: string;
	createdAt: Date;
	updatedAt: Date;
	status: string;
	note?: string | null;
	sellerUserId: string;
	lines: Array<CreateBuyerWholesaleFreightRequestResponseDataLines>;
	buyerUserId: string;
	shipTo?: { [key: string]: any; } | null;
	sellerNote?: string | null;
	quotedCents?: number | null;
	weightLbs?: number | null;
}
export function CreateBuyerWholesaleFreightRequestResponseDataFromJSON(json: any): CreateBuyerWholesaleFreightRequestResponseData {
	return CreateBuyerWholesaleFreightRequestResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleFreightRequestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleFreightRequestResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'status': json['status'],
		'note': json['note'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'lines': ((json['lines'] as Array<any>).map(CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSON)),
		'buyerUserId': json['buyerUserId'],
		'shipTo': json['shipTo'] ?? undefined,
		'sellerNote': json['sellerNote'] ?? undefined,
		'quotedCents': json['quotedCents'] ?? undefined,
		'weightLbs': json['weightLbs'] ?? undefined,
	};
}
export function CreateBuyerWholesaleFreightRequestResponseDataToJSON(value?: CreateBuyerWholesaleFreightRequestResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'status': value.status,
		'note': value.note,
		'sellerUserId': value.sellerUserId,
		'lines': ((value.lines as Array<any>).map(CreateBuyerWholesaleFreightRequestResponseDataLinesToJSON)),
		'buyerUserId': value.buyerUserId,
		'shipTo': value.shipTo,
		'sellerNote': value.sellerNote,
		'quotedCents': value.quotedCents,
		'weightLbs': value.weightLbs,
	};
}
