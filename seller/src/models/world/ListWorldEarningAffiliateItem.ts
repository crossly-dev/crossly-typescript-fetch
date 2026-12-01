export interface ListWorldEarningAffiliateItem {
	id: string;
	experienceId?: string | null;
	touchKind: string;
	touchedAt: string;
	feeCents: number;
	realisedFeeCents: number;
	affiliateBps: number;
	affiliateCents: number;
	state: ListWorldEarningAffiliateItemStateEnum;
	voidReason?: string | null;
	realisedAt?: string | null;
	createdAt: string;
}
export enum ListWorldEarningAffiliateItemStateEnum {
	Pending = 'pending',
	Void = 'void',
	Reversed = 'reversed',
	Posted = 'posted'
}
export function ListWorldEarningAffiliateItemFromJSON(json: any): ListWorldEarningAffiliateItem {
	return ListWorldEarningAffiliateItemFromJSONTyped(json, false);
}
export function ListWorldEarningAffiliateItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldEarningAffiliateItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'experienceId': json['experienceId'] ?? undefined,
		'touchKind': json['touchKind'],
		'touchedAt': json['touchedAt'],
		'feeCents': json['feeCents'],
		'realisedFeeCents': json['realisedFeeCents'],
		'affiliateBps': json['affiliateBps'],
		'affiliateCents': json['affiliateCents'],
		'state': json['state'],
		'voidReason': json['voidReason'] ?? undefined,
		'realisedAt': json['realisedAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListWorldEarningAffiliateItemToJSON(value?: ListWorldEarningAffiliateItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'experienceId': value.experienceId,
		'touchKind': value.touchKind,
		'touchedAt': value.touchedAt,
		'feeCents': value.feeCents,
		'realisedFeeCents': value.realisedFeeCents,
		'affiliateBps': value.affiliateBps,
		'affiliateCents': value.affiliateCents,
		'state': value.state,
		'voidReason': value.voidReason,
		'realisedAt': value.realisedAt,
		'createdAt': value.createdAt,
	};
}
