export interface ListIntegrationQuickbookTaxCodesItem {
	id: string;
	name: string;
}
export function ListIntegrationQuickbookTaxCodesItemFromJSON(json: any): ListIntegrationQuickbookTaxCodesItem {
	return ListIntegrationQuickbookTaxCodesItemFromJSONTyped(json, false);
}
export function ListIntegrationQuickbookTaxCodesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationQuickbookTaxCodesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
	};
}
export function ListIntegrationQuickbookTaxCodesItemToJSON(value?: ListIntegrationQuickbookTaxCodesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
	};
}
