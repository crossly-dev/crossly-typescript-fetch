export interface CreateStorefrontConsignmentConsignorAgreementResponseDataTerms {
	/** The consignor's share of the sale price, basis points 0..10000. */
	splitBps: number;
	/** The lowest price the store may sell for, cents; null = no floor. Also the buyout base. */
	minPriceCents?: number | null;
	/** Days the store keeps an item before it is due. */
	durationDays: number;
	unsoldAction: CreateStorefrontConsignmentConsignorAgreementResponseDataTermsUnsoldActionEnum;
}
export enum CreateStorefrontConsignmentConsignorAgreementResponseDataTermsUnsoldActionEnum {
	Reduce = 'reduce',
	Return = 'return',
	Buyout = 'buyout',
	Donate = 'donate'
}
export function CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSON(json: any): CreateStorefrontConsignmentConsignorAgreementResponseDataTerms {
	return CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorAgreementResponseDataTerms {
	if (json == null) return json;
	return {
		'splitBps': json['splitBps'],
		'minPriceCents': json['minPriceCents'] ?? undefined,
		'durationDays': json['durationDays'],
		'unsoldAction': json['unsoldAction'],
	};
}
export function CreateStorefrontConsignmentConsignorAgreementResponseDataTermsToJSON(value?: CreateStorefrontConsignmentConsignorAgreementResponseDataTerms | null): any {
	if (value == null) return value;
	return {
		'splitBps': value.splitBps,
		'minPriceCents': value.minPriceCents,
		'durationDays': value.durationDays,
		'unsoldAction': value.unsoldAction,
	};
}
