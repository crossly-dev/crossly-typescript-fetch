import { GetStoryAnalyticResponseDataAttributedSales, GetStoryAnalyticResponseDataAttributedSalesFromJSON, GetStoryAnalyticResponseDataAttributedSalesToJSON } from './GetStoryAnalyticResponseDataAttributedSales.ts';
import { GetStoryAnalyticResponseDataSlides, GetStoryAnalyticResponseDataSlidesFromJSON, GetStoryAnalyticResponseDataSlidesToJSON } from './GetStoryAnalyticResponseDataSlides.ts';
export interface GetStoryAnalyticResponseData {
	storyId: string;
	batchId?: string | null;
	status: GetStoryAnalyticResponseDataStatusEnum;
	postedAt: string;
	publishAt?: string | null;
	expiresAt: string;
	audience: string;
	views: number;
	completionPct?: number | null;
	stickerClicks: number;
	stickerClickers: number;
	addToCarts: number;
	attributedSales: GetStoryAnalyticResponseDataAttributedSales;
	slides: Array<GetStoryAnalyticResponseDataSlides>;
}
export enum GetStoryAnalyticResponseDataStatusEnum {
	Expired = 'expired',
	Live = 'live',
	Scheduled = 'scheduled'
}
export function GetStoryAnalyticResponseDataFromJSON(json: any): GetStoryAnalyticResponseData {
	return GetStoryAnalyticResponseDataFromJSONTyped(json, false);
}
export function GetStoryAnalyticResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoryAnalyticResponseData {
	if (json == null) return json;
	return {
		'storyId': json['storyId'],
		'batchId': json['batchId'] ?? undefined,
		'status': json['status'],
		'postedAt': json['postedAt'],
		'publishAt': json['publishAt'] ?? undefined,
		'expiresAt': json['expiresAt'],
		'audience': json['audience'],
		'views': json['views'],
		'completionPct': json['completionPct'] ?? undefined,
		'stickerClicks': json['stickerClicks'],
		'stickerClickers': json['stickerClickers'],
		'addToCarts': json['addToCarts'],
		'attributedSales': GetStoryAnalyticResponseDataAttributedSalesFromJSON(json['attributedSales']),
		'slides': ((json['slides'] as Array<any>).map(GetStoryAnalyticResponseDataSlidesFromJSON)),
	};
}
export function GetStoryAnalyticResponseDataToJSON(value?: GetStoryAnalyticResponseData | null): any {
	if (value == null) return value;
	return {
		'storyId': value.storyId,
		'batchId': value.batchId,
		'status': value.status,
		'postedAt': value.postedAt,
		'publishAt': value.publishAt,
		'expiresAt': value.expiresAt,
		'audience': value.audience,
		'views': value.views,
		'completionPct': value.completionPct,
		'stickerClicks': value.stickerClicks,
		'stickerClickers': value.stickerClickers,
		'addToCarts': value.addToCarts,
		'attributedSales': GetStoryAnalyticResponseDataAttributedSalesToJSON(value.attributedSales),
		'slides': ((value.slides as Array<any>).map(GetStoryAnalyticResponseDataSlidesToJSON)),
	};
}
