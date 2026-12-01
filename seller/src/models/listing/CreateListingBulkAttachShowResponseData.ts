import { CreateListingBulkAttachShowResponseDataItems, CreateListingBulkAttachShowResponseDataItemsFromJSON, CreateListingBulkAttachShowResponseDataItemsToJSON } from './CreateListingBulkAttachShowResponseDataItems.ts';
export interface CreateListingBulkAttachShowResponseData {
	source: CreateListingBulkAttachShowResponseDataSourceEnum;
	showId?: string | null;
	mode: CreateListingBulkAttachShowResponseDataModeEnum;
	attached: number;
	items: Array<CreateListingBulkAttachShowResponseDataItems>;
}
export enum CreateListingBulkAttachShowResponseDataSourceEnum {
	Whatnot = 'whatnot',
	Crossly = 'crossly'
}/**
*/
export enum CreateListingBulkAttachShowResponseDataModeEnum {
	Lineup = 'lineup',
	ReservedForLive = 'reserved_for_live',
	FlashSale = 'flash_sale'
}
export function CreateListingBulkAttachShowResponseDataFromJSON(json: any): CreateListingBulkAttachShowResponseData {
	return CreateListingBulkAttachShowResponseDataFromJSONTyped(json, false);
}
export function CreateListingBulkAttachShowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAttachShowResponseData {
	if (json == null) return json;
	return {
		'source': json['source'],
		'showId': json['showId'] ?? undefined,
		'mode': json['mode'],
		'attached': json['attached'],
		'items': ((json['items'] as Array<any>).map(CreateListingBulkAttachShowResponseDataItemsFromJSON)),
	};
}
export function CreateListingBulkAttachShowResponseDataToJSON(value?: CreateListingBulkAttachShowResponseData | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'showId': value.showId,
		'mode': value.mode,
		'attached': value.attached,
		'items': ((value.items as Array<any>).map(CreateListingBulkAttachShowResponseDataItemsToJSON)),
	};
}
