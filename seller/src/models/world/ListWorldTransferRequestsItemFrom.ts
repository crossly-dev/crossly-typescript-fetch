export interface ListWorldTransferRequestsItemFrom {
	userId: string;
	handle?: string | null;
	displayName?: string | null;
}
export function ListWorldTransferRequestsItemFromFromJSON(json: any): ListWorldTransferRequestsItemFrom {
	return ListWorldTransferRequestsItemFromFromJSONTyped(json, false);
}
export function ListWorldTransferRequestsItemFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTransferRequestsItemFrom {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'handle': json['handle'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
	};
}
export function ListWorldTransferRequestsItemFromToJSON(value?: ListWorldTransferRequestsItemFrom | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'handle': value.handle,
		'displayName': value.displayName,
	};
}
