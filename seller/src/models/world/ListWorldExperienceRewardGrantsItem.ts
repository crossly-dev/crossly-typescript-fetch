export interface ListWorldExperienceRewardGrantsItem {
	id: string;
	key: string;
	kind: ListWorldExperienceRewardGrantsItemKindEnum;
	sub: string;
	amount?: number | null;
	costCents: number;
	status: ListWorldExperienceRewardGrantsItemStatusEnum;
	serverId?: string | null;
	day: string;
	createdAt: string;
}
export enum ListWorldExperienceRewardGrantsItemKindEnum {
	Item = 'item',
	Cosm = 'cosm',
	Decor = 'decor',
	Cbx = 'cbx',
	Pin = 'pin',
	Emote = 'emote'
}/**
*/
export enum ListWorldExperienceRewardGrantsItemStatusEnum {
	Granted = 'granted',
	OwedCbx = 'owed_cbx',
	OwedCosm = 'owed_cosm'
}
export function ListWorldExperienceRewardGrantsItemFromJSON(json: any): ListWorldExperienceRewardGrantsItem {
	return ListWorldExperienceRewardGrantsItemFromJSONTyped(json, false);
}
export function ListWorldExperienceRewardGrantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceRewardGrantsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'key': json['key'],
		'kind': json['kind'],
		'sub': json['sub'],
		'amount': json['amount'] ?? undefined,
		'costCents': json['costCents'],
		'status': json['status'],
		'serverId': json['serverId'] ?? undefined,
		'day': json['day'],
		'createdAt': json['createdAt'],
	};
}
export function ListWorldExperienceRewardGrantsItemToJSON(value?: ListWorldExperienceRewardGrantsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'key': value.key,
		'kind': value.kind,
		'sub': value.sub,
		'amount': value.amount,
		'costCents': value.costCents,
		'status': value.status,
		'serverId': value.serverId,
		'day': value.day,
		'createdAt': value.createdAt,
	};
}
