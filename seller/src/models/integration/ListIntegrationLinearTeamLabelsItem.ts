export interface ListIntegrationLinearTeamLabelsItem {
	id: string;
	name: string;
	color?: string | null;
}
export function ListIntegrationLinearTeamLabelsItemFromJSON(json: any): ListIntegrationLinearTeamLabelsItem {
	return ListIntegrationLinearTeamLabelsItemFromJSONTyped(json, false);
}
export function ListIntegrationLinearTeamLabelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationLinearTeamLabelsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'color': json['color'] ?? undefined,
	};
}
export function ListIntegrationLinearTeamLabelsItemToJSON(value?: ListIntegrationLinearTeamLabelsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'color': value.color,
	};
}
