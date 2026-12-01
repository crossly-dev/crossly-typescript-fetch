import { exists } from '../../runtime.ts';
import { CreateBulkBatchItemResponseGrading, CreateBulkBatchItemResponseGradingFromJSON, CreateBulkBatchItemResponseGradingToJSON } from '../bulk/CreateBulkBatchItemResponseGrading.ts';
export interface ListGradingSubmissionsItem {
	id: string;
	mode: ListGradingSubmissionsItemModeEnum;
	/** The grading order (submission through Crossly) this card is in. */
	orderId?: string | null;
	runId?: string | null;
	runCutoffAt?: string | null;
	runStatus?: string | null;
	graderSlug: string;
	graderName: string;
	tierSlug?: string | null;
	inventoryItemId?: string | null;
	title: string;
	declaredValueCents: number;
	prescreen: boolean;
	status: ListGradingSubmissionsItemStatusEnum;
	missMode: string;
	returnMode: string;
	chargedCents: number;
	refundedCents: number;
	inboundLabelUrl?: string | null;
	inboundTracking?: string | null;
	returnTracking?: string | null;
	prescreenNote?: string | null;
	grading?: CreateBulkBatchItemResponseGrading | null;
	certVerified: boolean;
	createdAt: string;
	updatedAt: string;
}
export enum ListGradingSubmissionsItemModeEnum {
	Direct = 'direct',
	Order = 'order',
	Run = 'run'
}/**
*/
export enum ListGradingSubmissionsItemStatusEnum {
	Refunded = 'refunded',
	Received = 'received',
	Released = 'released',
	Reserved = 'reserved',
	Charged = 'charged',
	ShippedToHub = 'shipped_to_hub',
	PrescreenFailed = 'prescreen_failed',
	AtGrader = 'at_grader',
	Graded = 'graded',
	Returning = 'returning',
	Returned = 'returned',
	Vaulted = 'vaulted'
}
export function ListGradingSubmissionsItemFromJSON(json: any): ListGradingSubmissionsItem {
	return ListGradingSubmissionsItemFromJSONTyped(json, false);
}
export function ListGradingSubmissionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGradingSubmissionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'mode': json['mode'],
		'orderId': json['orderId'] ?? undefined,
		'runId': json['runId'] ?? undefined,
		'runCutoffAt': json['runCutoffAt'] ?? undefined,
		'runStatus': json['runStatus'] ?? undefined,
		'graderSlug': json['graderSlug'],
		'graderName': json['graderName'],
		'tierSlug': json['tierSlug'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'title': json['title'],
		'declaredValueCents': json['declaredValueCents'],
		'prescreen': json['prescreen'],
		'status': json['status'],
		'missMode': json['missMode'],
		'returnMode': json['returnMode'],
		'chargedCents': json['chargedCents'],
		'refundedCents': json['refundedCents'],
		'inboundLabelUrl': json['inboundLabelUrl'] ?? undefined,
		'inboundTracking': json['inboundTracking'] ?? undefined,
		'returnTracking': json['returnTracking'] ?? undefined,
		'prescreenNote': json['prescreenNote'] ?? undefined,
		'grading': !exists(json, 'grading') ? undefined : CreateBulkBatchItemResponseGradingFromJSON(json['grading']),
		'certVerified': json['certVerified'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListGradingSubmissionsItemToJSON(value?: ListGradingSubmissionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'mode': value.mode,
		'orderId': value.orderId,
		'runId': value.runId,
		'runCutoffAt': value.runCutoffAt,
		'runStatus': value.runStatus,
		'graderSlug': value.graderSlug,
		'graderName': value.graderName,
		'tierSlug': value.tierSlug,
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'declaredValueCents': value.declaredValueCents,
		'prescreen': value.prescreen,
		'status': value.status,
		'missMode': value.missMode,
		'returnMode': value.returnMode,
		'chargedCents': value.chargedCents,
		'refundedCents': value.refundedCents,
		'inboundLabelUrl': value.inboundLabelUrl,
		'inboundTracking': value.inboundTracking,
		'returnTracking': value.returnTracking,
		'prescreenNote': value.prescreenNote,
		'grading': CreateBulkBatchItemResponseGradingToJSON(value.grading),
		'certVerified': value.certVerified,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
