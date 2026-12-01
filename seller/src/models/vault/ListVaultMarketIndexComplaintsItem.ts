export interface ListVaultMarketIndexComplaintsItem {
	id: string;
	index?: string | null;
	subject: string;
	body: string;
	status: ListVaultMarketIndexComplaintsItemStatusEnum;
	response?: string | null;
	respondedAt?: string | null;
	createdAt: string;
}
export enum ListVaultMarketIndexComplaintsItemStatusEnum {
	Open = 'open',
	Closed = 'closed',
	Answered = 'answered'
}
export function ListVaultMarketIndexComplaintsItemFromJSON(json: any): ListVaultMarketIndexComplaintsItem {
	return ListVaultMarketIndexComplaintsItemFromJSONTyped(json, false);
}
export function ListVaultMarketIndexComplaintsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexComplaintsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'index': json['index'] ?? undefined,
		'subject': json['subject'],
		'body': json['body'],
		'status': json['status'],
		'response': json['response'] ?? undefined,
		'respondedAt': json['respondedAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListVaultMarketIndexComplaintsItemToJSON(value?: ListVaultMarketIndexComplaintsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'index': value.index,
		'subject': value.subject,
		'body': value.body,
		'status': value.status,
		'response': value.response,
		'respondedAt': value.respondedAt,
		'createdAt': value.createdAt,
	};
}
