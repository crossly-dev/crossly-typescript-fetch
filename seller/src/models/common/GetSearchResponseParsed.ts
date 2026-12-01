import { exists } from '../../runtime.ts';
import { GetSearchResponseParsedTypesItem, GetSearchResponseParsedTypesItemFromJSON, GetSearchResponseParsedTypesItemToJSON } from './GetSearchResponseParsedTypesItem.ts';
/** What the operators parsed to (echoed so the UI can show chips). */
export interface GetSearchResponseParsed {
	/** Free text left after operators. */
	text: string;
	types?: Array<GetSearchResponseParsedTypesItem> | null;
	sku?: string | null;
	orderId?: string | null;
	buyer?: string | null;
	tracking?: string | null;
	status?: string | null;
	platform?: string | null;
}
export function GetSearchResponseParsedFromJSON(json: any): GetSearchResponseParsed {
	return GetSearchResponseParsedFromJSONTyped(json, false);
}
export function GetSearchResponseParsedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSearchResponseParsed {
	if (json == null) return json;
	return {
		'text': json['text'],
		'types': !exists(json, 'types') ? undefined : (json['types'] === null ? null : (json['types'] as Array<any>).map(GetSearchResponseParsedTypesItemFromJSON)),
		'sku': json['sku'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'buyer': json['buyer'] ?? undefined,
		'tracking': json['tracking'] ?? undefined,
		'status': json['status'] ?? undefined,
		'platform': json['platform'] ?? undefined,
	};
}
export function GetSearchResponseParsedToJSON(value?: GetSearchResponseParsed | null): any {
	if (value == null) return value;
	return {
		'text': value.text,
		'types': value.types === undefined ? undefined : (value.types === null ? null : (value.types as Array<any>).map(GetSearchResponseParsedTypesItemToJSON)),
		'sku': value.sku,
		'orderId': value.orderId,
		'buyer': value.buyer,
		'tracking': value.tracking,
		'status': value.status,
		'platform': value.platform,
	};
}
