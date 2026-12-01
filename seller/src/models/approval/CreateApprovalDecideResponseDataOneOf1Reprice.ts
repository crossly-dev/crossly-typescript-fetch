export interface CreateApprovalDecideResponseDataOneOf1Reprice {
	platform?: string | null;
	strategy: string;
	reason: string;
	oldPriceCents?: number | null;
	newPriceCents?: number | null;
	floorCents?: number | null;
	ruleId?: string | null;
}
export function CreateApprovalDecideResponseDataOneOf1RepriceFromJSON(json: any): CreateApprovalDecideResponseDataOneOf1Reprice {
	return CreateApprovalDecideResponseDataOneOf1RepriceFromJSONTyped(json, false);
}
export function CreateApprovalDecideResponseDataOneOf1RepriceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseDataOneOf1Reprice {
	if (json == null) return json;
	return {
		'platform': json['platform'] ?? undefined,
		'strategy': json['strategy'],
		'reason': json['reason'],
		'oldPriceCents': json['oldPriceCents'] ?? undefined,
		'newPriceCents': json['newPriceCents'] ?? undefined,
		'floorCents': json['floorCents'] ?? undefined,
		'ruleId': json['ruleId'] ?? undefined,
	};
}
export function CreateApprovalDecideResponseDataOneOf1RepriceToJSON(value?: CreateApprovalDecideResponseDataOneOf1Reprice | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'strategy': value.strategy,
		'reason': value.reason,
		'oldPriceCents': value.oldPriceCents,
		'newPriceCents': value.newPriceCents,
		'floorCents': value.floorCents,
		'ruleId': value.ruleId,
	};
}
