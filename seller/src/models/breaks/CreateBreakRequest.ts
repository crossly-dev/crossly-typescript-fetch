export interface CreateBreakRequest {
	listingSlug: string;
	title: string;
	format: CreateBreakRequestFormatEnum;
	spots: any | null;
	product?: string;
	streamId?: string;
}
export enum CreateBreakRequestFormatEnum {
	Pick = 'pick',
	Random = 'random'
}
export function CreateBreakRequestFromJSON(json: any): CreateBreakRequest {
	return CreateBreakRequestFromJSONTyped(json, false);
}
export function CreateBreakRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBreakRequest {
	if (json == null) return json;
	return {
		'listingSlug': json['listingSlug'],
		'title': json['title'],
		'format': json['format'],
		'spots': json['spots'],
		'product': json['product'] ?? undefined,
		'streamId': json['streamId'] ?? undefined,
	};
}
export function CreateBreakRequestToJSON(value?: CreateBreakRequest | null): any {
	if (value == null) return value;
	return {
		'listingSlug': value.listingSlug,
		'title': value.title,
		'format': value.format,
		'spots': value.spots,
		'product': value.product,
		'streamId': value.streamId,
	};
}
