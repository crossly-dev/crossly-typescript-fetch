import { exists } from '../../runtime.ts';
import { CreateRestockOrderRequestLines, CreateRestockOrderRequestLinesFromJSON, CreateRestockOrderRequestLinesToJSON } from './CreateRestockOrderRequestLines.ts';
export interface UpdateRestockOrderRequest {
	supplierName?: string;
	supplierUserId?: string | null;
	reference?: string | null;
	shippingCents?: number;
	note?: string | null;
	expectedAt?: string | null;
	/** Replaces every line (a draft only). */
	lines?: Array<CreateRestockOrderRequestLines>;
	/** ordered (send it) or closed (finish it, received in part or not at all). */
	status?: UpdateRestockOrderRequestStatusEnum;
}
export enum UpdateRestockOrderRequestStatusEnum {
	Closed = 'closed',
	Ordered = 'ordered'
}
export function UpdateRestockOrderRequestFromJSON(json: any): UpdateRestockOrderRequest {
	return UpdateRestockOrderRequestFromJSONTyped(json, false);
}
export function UpdateRestockOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRestockOrderRequest {
	if (json == null) return json;
	return {
		'supplierName': json['supplierName'] ?? undefined,
		'supplierUserId': json['supplierUserId'] ?? undefined,
		'reference': json['reference'] ?? undefined,
		'shippingCents': json['shippingCents'] ?? undefined,
		'note': json['note'] ?? undefined,
		'expectedAt': json['expectedAt'] ?? undefined,
		'lines': !exists(json, 'lines') ? undefined : ((json['lines'] as Array<any>).map(CreateRestockOrderRequestLinesFromJSON)),
		'status': json['status'] ?? undefined,
	};
}
export function UpdateRestockOrderRequestToJSON(value?: UpdateRestockOrderRequest | null): any {
	if (value == null) return value;
	return {
		'supplierName': value.supplierName,
		'supplierUserId': value.supplierUserId,
		'reference': value.reference,
		'shippingCents': value.shippingCents,
		'note': value.note,
		'expectedAt': value.expectedAt,
		'lines': value.lines === undefined ? undefined : ((value.lines as Array<any>).map(CreateRestockOrderRequestLinesToJSON)),
		'status': value.status,
	};
}
