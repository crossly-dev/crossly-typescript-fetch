export interface CreateProductFeedCopyRequest {
	storefrontIds: Array<string>;
}
export function CreateProductFeedCopyRequestFromJSON(json: any): CreateProductFeedCopyRequest {
	return CreateProductFeedCopyRequestFromJSONTyped(json, false);
}
export function CreateProductFeedCopyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedCopyRequest {
	if (json == null) return json;
	return {
		'storefrontIds': json['storefrontIds'],
	};
}
export function CreateProductFeedCopyRequestToJSON(value?: CreateProductFeedCopyRequest | null): any {
	if (value == null) return value;
	return {
		'storefrontIds': value.storefrontIds,
	};
}
