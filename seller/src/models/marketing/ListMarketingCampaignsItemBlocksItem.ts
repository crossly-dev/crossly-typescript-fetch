export interface ListMarketingCampaignsItemBlocksItem {
	type: string;
	heading?: string;
	body?: string | null;
	imageUrl?: string | null;
	buttonLabel?: string | null;
	buttonUrl?: string | null;
	title?: string | null;
	code?: string;
	headline?: string | null;
	showId?: string;
	dropId?: string;
	label?: string;
	url?: string;
}
export function ListMarketingCampaignsItemBlocksItemFromJSON(json: any): ListMarketingCampaignsItemBlocksItem {
	return ListMarketingCampaignsItemBlocksItemFromJSONTyped(json, false);
}
export function ListMarketingCampaignsItemBlocksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignsItemBlocksItem {
	if (json == null) return json;
	return {
		'type': json['type'],
		'heading': json['heading'] ?? undefined,
		'body': json['body'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'buttonLabel': json['buttonLabel'] ?? undefined,
		'buttonUrl': json['buttonUrl'] ?? undefined,
		'title': json['title'] ?? undefined,
		'code': json['code'] ?? undefined,
		'headline': json['headline'] ?? undefined,
		'showId': json['showId'] ?? undefined,
		'dropId': json['dropId'] ?? undefined,
		'label': json['label'] ?? undefined,
		'url': json['url'] ?? undefined,
	};
}
export function ListMarketingCampaignsItemBlocksItemToJSON(value?: ListMarketingCampaignsItemBlocksItem | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'heading': value.heading,
		'body': value.body,
		'imageUrl': value.imageUrl,
		'buttonLabel': value.buttonLabel,
		'buttonUrl': value.buttonUrl,
		'title': value.title,
		'code': value.code,
		'headline': value.headline,
		'showId': value.showId,
		'dropId': value.dropId,
		'label': value.label,
		'url': value.url,
	};
}
