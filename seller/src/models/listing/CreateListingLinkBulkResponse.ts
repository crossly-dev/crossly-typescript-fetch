import { CreateListingLinkBulkResponseMeta, CreateListingLinkBulkResponseMetaFromJSON, CreateListingLinkBulkResponseMetaToJSON } from './CreateListingLinkBulkResponseMeta.ts';
export interface CreateListingLinkBulkResponse {
	data: Array<any>;
	meta: CreateListingLinkBulkResponseMeta;
}
export function CreateListingLinkBulkResponseFromJSON(json: any): CreateListingLinkBulkResponse {
	return CreateListingLinkBulkResponseFromJSONTyped(json, false);
}
export function CreateListingLinkBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkBulkResponse {
	if (json == null) return json;
	return {
		'data': json['data'],
		'meta': CreateListingLinkBulkResponseMetaFromJSON(json['meta']),
	};
}
export function CreateListingLinkBulkResponseToJSON(value?: CreateListingLinkBulkResponse | null): any {
	if (value == null) return value;
	return {
		'data': value.data,
		'meta': CreateListingLinkBulkResponseMetaToJSON(value.meta),
	};
}
