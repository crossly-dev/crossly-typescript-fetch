import { GetVaultMarketWidgetMarkResponsePoints, GetVaultMarketWidgetMarkResponsePointsFromJSON, GetVaultMarketWidgetMarkResponsePointsToJSON } from './GetVaultMarketWidgetMarkResponsePoints.ts';
import { ListVaultMarketOpeningItemMark, ListVaultMarketOpeningItemMarkFromJSON, ListVaultMarketOpeningItemMarkToJSON } from './ListVaultMarketOpeningItemMark.ts';
export interface GetVaultMarketWidgetMarkResponse {
	bookKey: string;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	condition: string;
	gradeKey?: string | null;
	mark: ListVaultMarketOpeningItemMark;
	trades30d: number;
	insufficient: boolean;
	points: Array<GetVaultMarketWidgetMarkResponsePoints>;
	href: string;
}
export function GetVaultMarketWidgetMarkResponseFromJSON(json: any): GetVaultMarketWidgetMarkResponse {
	return GetVaultMarketWidgetMarkResponseFromJSONTyped(json, false);
}
export function GetVaultMarketWidgetMarkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetMarkResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'mark': ListVaultMarketOpeningItemMarkFromJSON(json['mark']),
		'trades30d': json['trades30d'],
		'insufficient': json['insufficient'],
		'points': ((json['points'] as Array<any>).map(GetVaultMarketWidgetMarkResponsePointsFromJSON)),
		'href': json['href'],
	};
}
export function GetVaultMarketWidgetMarkResponseToJSON(value?: GetVaultMarketWidgetMarkResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'mark': ListVaultMarketOpeningItemMarkToJSON(value.mark),
		'trades30d': value.trades30d,
		'insufficient': value.insufficient,
		'points': ((value.points as Array<any>).map(GetVaultMarketWidgetMarkResponsePointsToJSON)),
		'href': value.href,
	};
}
