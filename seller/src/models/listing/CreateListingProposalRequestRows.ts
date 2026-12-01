export interface CreateListingProposalRequestRows {
	id: string;
	fields: { [key: string]: any; };
}
export function CreateListingProposalRequestRowsFromJSON(json: any): CreateListingProposalRequestRows {
	return CreateListingProposalRequestRowsFromJSONTyped(json, false);
}
export function CreateListingProposalRequestRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalRequestRows {
	if (json == null) return json;
	return {
		'id': json['id'],
		'fields': json['fields'],
	};
}
export function CreateListingProposalRequestRowsToJSON(value?: CreateListingProposalRequestRows | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'fields': value.fields,
	};
}
