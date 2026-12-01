export interface GetGameEventSummaryResponseDataOneOfPlace {
	kind: GetGameEventSummaryResponseDataOneOfPlaceKindEnum;
	name: string;
	slug?: string | null;
}
export enum GetGameEventSummaryResponseDataOneOfPlaceKindEnum {
	Showroom = 'showroom',
	Plot = 'plot',
	Convention = 'convention'
}
export function GetGameEventSummaryResponseDataOneOfPlaceFromJSON(json: any): GetGameEventSummaryResponseDataOneOfPlace {
	return GetGameEventSummaryResponseDataOneOfPlaceFromJSONTyped(json, false);
}
export function GetGameEventSummaryResponseDataOneOfPlaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameEventSummaryResponseDataOneOfPlace {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'name': json['name'],
		'slug': json['slug'] ?? undefined,
	};
}
export function GetGameEventSummaryResponseDataOneOfPlaceToJSON(value?: GetGameEventSummaryResponseDataOneOfPlace | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'name': value.name,
		'slug': value.slug,
	};
}
