export interface DeleteDiscordResponseData {
	unlinked: boolean;
}
export function DeleteDiscordResponseDataFromJSON(json: any): DeleteDiscordResponseData {
	return DeleteDiscordResponseDataFromJSONTyped(json, false);
}
export function DeleteDiscordResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDiscordResponseData {
	if (json == null) return json;
	return {
		'unlinked': json['unlinked'],
	};
}
export function DeleteDiscordResponseDataToJSON(value?: DeleteDiscordResponseData | null): any {
	if (value == null) return value;
	return {
		'unlinked': value.unlinked,
	};
}
