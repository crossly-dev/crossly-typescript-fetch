import { CreateStorefrontConsignmentConsignorAgreementRequestTerms, CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSON, CreateStorefrontConsignmentConsignorAgreementRequestTermsToJSON } from './CreateStorefrontConsignmentConsignorAgreementRequestTerms.ts';
export interface CreateStorefrontConsignmentConsignorAgreementRequest {
	terms: CreateStorefrontConsignmentConsignorAgreementRequestTerms;
	/** The consignor's typed name; with `signed` it is their signature. */
	signatureName?: string | null;
	signed?: boolean;
}
export function CreateStorefrontConsignmentConsignorAgreementRequestFromJSON(json: any): CreateStorefrontConsignmentConsignorAgreementRequest {
	return CreateStorefrontConsignmentConsignorAgreementRequestFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentConsignorAgreementRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorAgreementRequest {
	if (json == null) return json;
	return {
		'terms': CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSON(json['terms']),
		'signatureName': json['signatureName'] ?? undefined,
		'signed': json['signed'] ?? undefined,
	};
}
export function CreateStorefrontConsignmentConsignorAgreementRequestToJSON(value?: CreateStorefrontConsignmentConsignorAgreementRequest | null): any {
	if (value == null) return value;
	return {
		'terms': CreateStorefrontConsignmentConsignorAgreementRequestTermsToJSON(value.terms),
		'signatureName': value.signatureName,
		'signed': value.signed,
	};
}
