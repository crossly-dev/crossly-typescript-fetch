export interface ListSalesItemDocuments {
	url: string;
	name: string;
}
export function ListSalesItemDocumentsFromJSON(json: any): ListSalesItemDocuments {
	return ListSalesItemDocumentsFromJSONTyped(json, false);
}
export function ListSalesItemDocumentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSalesItemDocuments {
	if (json == null) return json;
	return {
		'url': json['url'],
		'name': json['name'],
	};
}
export function ListSalesItemDocumentsToJSON(value?: ListSalesItemDocuments | null): any {
	if (value == null) return value;
	return {
		'url': value.url,
		'name': value.name,
	};
}
