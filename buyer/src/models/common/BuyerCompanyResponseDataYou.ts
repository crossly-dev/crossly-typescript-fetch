export interface BuyerCompanyResponseDataYou {
	memberId: string;
	role: BuyerCompanyResponseDataYouRoleEnum;
	approvalLimitCents?: number | null;
}
export enum BuyerCompanyResponseDataYouRoleEnum {
	Buyer = 'buyer',
	Owner = 'owner',
	Viewer = 'viewer',
	AccountsPayable = 'accounts_payable'
}
export function BuyerCompanyResponseDataYouFromJSON(json: any): BuyerCompanyResponseDataYou {
	return BuyerCompanyResponseDataYouFromJSONTyped(json, false);
}
export function BuyerCompanyResponseDataYouFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerCompanyResponseDataYou {
	if (json == null) return json;
	return {
		'memberId': json['memberId'],
		'role': json['role'],
		'approvalLimitCents': json['approvalLimitCents'] ?? undefined,
	};
}
export function BuyerCompanyResponseDataYouToJSON(value?: BuyerCompanyResponseDataYou | null): any {
	if (value == null) return value;
	return {
		'memberId': value.memberId,
		'role': value.role,
		'approvalLimitCents': value.approvalLimitCents,
	};
}
