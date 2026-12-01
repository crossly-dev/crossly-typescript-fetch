export interface CreateListingTagRenameResponse {
	updated: number;
	merged: boolean;
	tag: string;
}
export function CreateListingTagRenameResponseFromJSON(json: any): CreateListingTagRenameResponse {
	return CreateListingTagRenameResponseFromJSONTyped(json, false);
}
export function CreateListingTagRenameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingTagRenameResponse {
	if (json == null) return json;
	return {
		'updated': json['updated'],
		'merged': json['merged'],
		'tag': json['tag'],
	};
}
export function CreateListingTagRenameResponseToJSON(value?: CreateListingTagRenameResponse | null): any {
	if (value == null) return value;
	return {
		'updated': value.updated,
		'merged': value.merged,
		'tag': value.tag,
	};
}
