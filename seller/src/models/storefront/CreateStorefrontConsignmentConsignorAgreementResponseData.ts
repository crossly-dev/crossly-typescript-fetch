import { CreateStorefrontConsignmentConsignorAgreementResponseDataTerms, CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSON, CreateStorefrontConsignmentConsignorAgreementResponseDataTermsToJSON } from './CreateStorefrontConsignmentConsignorAgreementResponseDataTerms.ts';
export interface CreateStorefrontConsignmentConsignorAgreementResponseData {
	id: string;
	consignorId: string;
	terms: CreateStorefrontConsignmentConsignorAgreementResponseDataTerms;
	signedAt?: string | null;
	signatureName?: string | null;
	createdAt: string;
}
export function CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSON(json: any): CreateStorefrontConsignmentConsignorAgreementResponseData {
	return CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorAgreementResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'consignorId': json['consignorId'],
		'terms': CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSON(json['terms']),
		'signedAt': json['signedAt'] ?? undefined,
		'signatureName': json['signatureName'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function CreateStorefrontConsignmentConsignorAgreementResponseDataToJSON(value?: CreateStorefrontConsignmentConsignorAgreementResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'consignorId': value.consignorId,
		'terms': CreateStorefrontConsignmentConsignorAgreementResponseDataTermsToJSON(value.terms),
		'signedAt': value.signedAt,
		'signatureName': value.signatureName,
		'createdAt': value.createdAt,
	};
}
