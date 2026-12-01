import { GetWorldTransparencyResponseDataTotals, GetWorldTransparencyResponseDataTotalsFromJSON, GetWorldTransparencyResponseDataTotalsToJSON } from './GetWorldTransparencyResponseDataTotals.ts';
export interface ListWorldTransparencyItem {
	month: string;
	publishedAt: string;
	totals: GetWorldTransparencyResponseDataTotals;
}
export function ListWorldTransparencyItemFromJSON(json: any): ListWorldTransparencyItem {
	return ListWorldTransparencyItemFromJSONTyped(json, false);
}
export function ListWorldTransparencyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTransparencyItem {
	if (json == null) return json;
	return {
		'month': json['month'],
		'publishedAt': json['publishedAt'],
		'totals': GetWorldTransparencyResponseDataTotalsFromJSON(json['totals']),
	};
}
export function ListWorldTransparencyItemToJSON(value?: ListWorldTransparencyItem | null): any {
	if (value == null) return value;
	return {
		'month': value.month,
		'publishedAt': value.publishedAt,
		'totals': GetWorldTransparencyResponseDataTotalsToJSON(value.totals),
	};
}
