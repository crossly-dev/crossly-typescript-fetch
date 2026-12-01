export interface GetWorldConventionManageResponseSellers {
	exhibitorId: string;
	userId: string;
	name: string;
	status: GetWorldConventionManageResponseSellersStatusEnum;
	tierId?: string | null;
	boothKey?: string | null;
	feeCents: number;
	paidCents: number;
	paid: boolean;
	paymentRail?: string | null;
	checkedInAt?: string | null;
	listingIds: Array<string>;
	note?: string | null;
	appliedAt: string;
}
export enum GetWorldConventionManageResponseSellersStatusEnum {
	Accepted = 'accepted',
	Declined = 'declined',
	Applied = 'applied',
	Withdrawn = 'withdrawn',
	Invited = 'invited'
}
export function GetWorldConventionManageResponseSellersFromJSON(json: any): GetWorldConventionManageResponseSellers {
	return GetWorldConventionManageResponseSellersFromJSONTyped(json, false);
}
export function GetWorldConventionManageResponseSellersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionManageResponseSellers {
	if (json == null) return json;
	return {
		'exhibitorId': json['exhibitorId'],
		'userId': json['userId'],
		'name': json['name'],
		'status': json['status'],
		'tierId': json['tierId'] ?? undefined,
		'boothKey': json['boothKey'] ?? undefined,
		'feeCents': json['feeCents'],
		'paidCents': json['paidCents'],
		'paid': json['paid'],
		'paymentRail': json['paymentRail'] ?? undefined,
		'checkedInAt': json['checkedInAt'] ?? undefined,
		'listingIds': json['listingIds'],
		'note': json['note'] ?? undefined,
		'appliedAt': json['appliedAt'],
	};
}
export function GetWorldConventionManageResponseSellersToJSON(value?: GetWorldConventionManageResponseSellers | null): any {
	if (value == null) return value;
	return {
		'exhibitorId': value.exhibitorId,
		'userId': value.userId,
		'name': value.name,
		'status': value.status,
		'tierId': value.tierId,
		'boothKey': value.boothKey,
		'feeCents': value.feeCents,
		'paidCents': value.paidCents,
		'paid': value.paid,
		'paymentRail': value.paymentRail,
		'checkedInAt': value.checkedInAt,
		'listingIds': value.listingIds,
		'note': value.note,
		'appliedAt': value.appliedAt,
	};
}
