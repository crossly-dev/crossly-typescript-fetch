import { exists } from '../../runtime.ts';
import { CreateCbxAccrualPurchaseRequestTarget, CreateCbxAccrualPurchaseRequestTargetFromJSON, CreateCbxAccrualPurchaseRequestTargetToJSON } from './CreateCbxAccrualPurchaseRequestTarget.ts';
export interface CreateCbxAccrualPurchaseRequest {
	subjectId: string;
	paidCents: number;
	externalId: string;
	tierSlug?: string;
	target?: CreateCbxAccrualPurchaseRequestTarget;
}
export function CreateCbxAccrualPurchaseRequestFromJSON(json: any): CreateCbxAccrualPurchaseRequest {
	return CreateCbxAccrualPurchaseRequestFromJSONTyped(json, false);
}
export function CreateCbxAccrualPurchaseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualPurchaseRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'paidCents': json['paidCents'],
		'externalId': json['externalId'],
		'tierSlug': json['tierSlug'] ?? undefined,
		'target': !exists(json, 'target') ? undefined : CreateCbxAccrualPurchaseRequestTargetFromJSON(json['target']),
	};
}
export function CreateCbxAccrualPurchaseRequestToJSON(value?: CreateCbxAccrualPurchaseRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'paidCents': value.paidCents,
		'externalId': value.externalId,
		'tierSlug': value.tierSlug,
		'target': CreateCbxAccrualPurchaseRequestTargetToJSON(value.target),
	};
}
