export interface ListBuyerAgentSessionsItem {
	id: string;
	title?: string | null;
	turnCount: number;
	updatedAt: Date;
}
export function ListBuyerAgentSessionsItemFromJSON(json: any): ListBuyerAgentSessionsItem {
	return ListBuyerAgentSessionsItemFromJSONTyped(json, false);
}
export function ListBuyerAgentSessionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerAgentSessionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'turnCount': json['turnCount'],
		'updatedAt': (new Date(json['updatedAt'])),
	};
}
export function ListBuyerAgentSessionsItemToJSON(value?: ListBuyerAgentSessionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'turnCount': value.turnCount,
		'updatedAt': (value.updatedAt.toISOString()),
	};
}
