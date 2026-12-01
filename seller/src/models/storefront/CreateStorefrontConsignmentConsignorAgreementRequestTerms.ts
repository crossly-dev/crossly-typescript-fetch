export interface CreateStorefrontConsignmentConsignorAgreementRequestTerms {
	splitBps: number;
	minPriceCents: number | null;
	durationDays: number;
	unsoldAction: CreateStorefrontConsignmentConsignorAgreementRequestTermsUnsoldActionEnum;
}
export enum CreateStorefrontConsignmentConsignorAgreementRequestTermsUnsoldActionEnum {
	Reduce = 'reduce',
	Return = 'return',
	Buyout = 'buyout',
	Donate = 'donate'
}
export function CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSON(json: any): CreateStorefrontConsignmentConsignorAgreementRequestTerms {
	return CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorAgreementRequestTerms {
	if (json == null) return json;
	return {
		'splitBps': json['splitBps'],
		'minPriceCents': json['minPriceCents'],
		'durationDays': json['durationDays'],
		'unsoldAction': json['unsoldAction'],
	};
}
export function CreateStorefrontConsignmentConsignorAgreementRequestTermsToJSON(value?: CreateStorefrontConsignmentConsignorAgreementRequestTerms | null): any {
	if (value == null) return value;
	return {
		'splitBps': value.splitBps,
		'minPriceCents': value.minPriceCents,
		'durationDays': value.durationDays,
		'unsoldAction': value.unsoldAction,
	};
}
