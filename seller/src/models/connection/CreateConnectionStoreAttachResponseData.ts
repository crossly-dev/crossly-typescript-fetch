export interface CreateConnectionStoreAttachResponseData {
	attached: boolean;
}
export function CreateConnectionStoreAttachResponseDataFromJSON(json: any): CreateConnectionStoreAttachResponseData {
	return CreateConnectionStoreAttachResponseDataFromJSONTyped(json, false);
}
export function CreateConnectionStoreAttachResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreAttachResponseData {
	if (json == null) return json;
	return {
		'attached': json['attached'],
	};
}
export function CreateConnectionStoreAttachResponseDataToJSON(value?: CreateConnectionStoreAttachResponseData | null): any {
	if (value == null) return value;
	return {
		'attached': value.attached,
	};
}
