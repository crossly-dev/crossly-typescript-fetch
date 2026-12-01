export interface ListWorldExperienceRewardLedgerItem {
	id: string;
	kind: ListWorldExperienceRewardLedgerItemKindEnum;
	amountCents: number;
	actor: string;
	grantId?: string | null;
	memo?: string | null;
	createdAt: string;
}
export enum ListWorldExperienceRewardLedgerItemKindEnum {
	Refund = 'refund',
	Deposit = 'deposit',
	Grant = 'grant'
}
export function ListWorldExperienceRewardLedgerItemFromJSON(json: any): ListWorldExperienceRewardLedgerItem {
	return ListWorldExperienceRewardLedgerItemFromJSONTyped(json, false);
}
export function ListWorldExperienceRewardLedgerItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceRewardLedgerItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'amountCents': json['amountCents'],
		'actor': json['actor'],
		'grantId': json['grantId'] ?? undefined,
		'memo': json['memo'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListWorldExperienceRewardLedgerItemToJSON(value?: ListWorldExperienceRewardLedgerItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'amountCents': value.amountCents,
		'actor': value.actor,
		'grantId': value.grantId,
		'memo': value.memo,
		'createdAt': value.createdAt,
	};
}
