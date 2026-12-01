import { GetConnectionStoreResponseDataAttachments, GetConnectionStoreResponseDataAttachmentsFromJSON, GetConnectionStoreResponseDataAttachmentsToJSON } from './GetConnectionStoreResponseDataAttachments.ts';
import { GetConnectionStoreResponseDataStores, GetConnectionStoreResponseDataStoresFromJSON, GetConnectionStoreResponseDataStoresToJSON } from './GetConnectionStoreResponseDataStores.ts';
export interface GetConnectionStoreResponseData {
	stores: Array<GetConnectionStoreResponseDataStores>;
	attachments: Array<GetConnectionStoreResponseDataAttachments>;
}
export function GetConnectionStoreResponseDataFromJSON(json: any): GetConnectionStoreResponseData {
	return GetConnectionStoreResponseDataFromJSONTyped(json, false);
}
export function GetConnectionStoreResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionStoreResponseData {
	if (json == null) return json;
	return {
		'stores': ((json['stores'] as Array<any>).map(GetConnectionStoreResponseDataStoresFromJSON)),
		'attachments': ((json['attachments'] as Array<any>).map(GetConnectionStoreResponseDataAttachmentsFromJSON)),
	};
}
export function GetConnectionStoreResponseDataToJSON(value?: GetConnectionStoreResponseData | null): any {
	if (value == null) return value;
	return {
		'stores': ((value.stores as Array<any>).map(GetConnectionStoreResponseDataStoresToJSON)),
		'attachments': ((value.attachments as Array<any>).map(GetConnectionStoreResponseDataAttachmentsToJSON)),
	};
}
