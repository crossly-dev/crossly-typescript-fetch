export interface ListIntegrationLinearTeamsItem {
	id: string;
	name: string;
	key: string;
}
export function ListIntegrationLinearTeamsItemFromJSON(json: any): ListIntegrationLinearTeamsItem {
	return ListIntegrationLinearTeamsItemFromJSONTyped(json, false);
}
export function ListIntegrationLinearTeamsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationLinearTeamsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'key': json['key'],
	};
}
export function ListIntegrationLinearTeamsItemToJSON(value?: ListIntegrationLinearTeamsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'key': value.key,
	};
}
