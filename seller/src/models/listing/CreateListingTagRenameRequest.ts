export interface CreateListingTagRenameRequest {
	from: string;
	to: string;
}
export function CreateListingTagRenameRequestFromJSON(json: any): CreateListingTagRenameRequest {
	return CreateListingTagRenameRequestFromJSONTyped(json, false);
}
export function CreateListingTagRenameRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingTagRenameRequest {
	if (json == null) return json;
	return {
		'from': json['from'],
		'to': json['to'],
	};
}
export function CreateListingTagRenameRequestToJSON(value?: CreateListingTagRenameRequest | null): any {
	if (value == null) return value;
	return {
		'from': value.from,
		'to': value.to,
	};
}
