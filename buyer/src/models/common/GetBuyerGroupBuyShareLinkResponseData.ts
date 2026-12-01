import { exists } from '../../runtime.ts';
import { GetBuyerGroupBuyShareLinkResponseDataNext, GetBuyerGroupBuyShareLinkResponseDataNextFromJSON, GetBuyerGroupBuyShareLinkResponseDataNextToJSON } from './GetBuyerGroupBuyShareLinkResponseDataNext.ts';
export interface GetBuyerGroupBuyShareLinkResponseData {
	url: string;
	text: string;
	imageUrl?: string | null;
	refCode?: string | null;
	next?: GetBuyerGroupBuyShareLinkResponseDataNext | null;
}
export function GetBuyerGroupBuyShareLinkResponseDataFromJSON(json: any): GetBuyerGroupBuyShareLinkResponseData {
	return GetBuyerGroupBuyShareLinkResponseDataFromJSONTyped(json, false);
}
export function GetBuyerGroupBuyShareLinkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGroupBuyShareLinkResponseData {
	if (json == null) return json;
	return {
		'url': json['url'],
		'text': json['text'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'refCode': json['refCode'] ?? undefined,
		'next': !exists(json, 'next') ? undefined : GetBuyerGroupBuyShareLinkResponseDataNextFromJSON(json['next']),
	};
}
export function GetBuyerGroupBuyShareLinkResponseDataToJSON(value?: GetBuyerGroupBuyShareLinkResponseData | null): any {
	if (value == null) return value;
	return {
		'url': value.url,
		'text': value.text,
		'imageUrl': value.imageUrl,
		'refCode': value.refCode,
		'next': GetBuyerGroupBuyShareLinkResponseDataNextToJSON(value.next),
	};
}
