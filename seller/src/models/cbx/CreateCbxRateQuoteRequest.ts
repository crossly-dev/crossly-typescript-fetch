import { exists } from '../../runtime.ts';
import { CreateCbxAccrualPurchaseRequestTarget, CreateCbxAccrualPurchaseRequestTargetFromJSON, CreateCbxAccrualPurchaseRequestTargetToJSON } from './CreateCbxAccrualPurchaseRequestTarget.ts';
export interface CreateCbxRateQuoteRequest {
	subjectId: string;
	paidCents: number;
	tierSlug?: string;
	target?: CreateCbxAccrualPurchaseRequestTarget;
}
export function CreateCbxRateQuoteRequestFromJSON(json: any): CreateCbxRateQuoteRequest {
	return CreateCbxRateQuoteRequestFromJSONTyped(json, false);
}
export function CreateCbxRateQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRateQuoteRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'paidCents': json['paidCents'],
		'tierSlug': json['tierSlug'] ?? undefined,
		'target': !exists(json, 'target') ? undefined : CreateCbxAccrualPurchaseRequestTargetFromJSON(json['target']),
	};
}
export function CreateCbxRateQuoteRequestToJSON(value?: CreateCbxRateQuoteRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'paidCents': value.paidCents,
		'tierSlug': value.tierSlug,
		'target': CreateCbxAccrualPurchaseRequestTargetToJSON(value.target),
	};
}
