import { exists } from '../../runtime.ts';
import { ListProfileStatsItemDisplayBand, ListProfileStatsItemDisplayBandFromJSON, ListProfileStatsItemDisplayBandToJSON } from './ListProfileStatsItemDisplayBand.ts';
export interface ListProfileStatsItemDisplay {
	mode: ListProfileStatsItemDisplayModeEnum;
	text: string;
	band?: ListProfileStatsItemDisplayBand | null;
}
export enum ListProfileStatsItemDisplayModeEnum {
	Tier = 'tier',
	Exact = 'exact',
	Rounded = 'rounded'
}
export function ListProfileStatsItemDisplayFromJSON(json: any): ListProfileStatsItemDisplay {
	return ListProfileStatsItemDisplayFromJSONTyped(json, false);
}
export function ListProfileStatsItemDisplayFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemDisplay {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'text': json['text'],
		'band': !exists(json, 'band') ? undefined : ListProfileStatsItemDisplayBandFromJSON(json['band']),
	};
}
export function ListProfileStatsItemDisplayToJSON(value?: ListProfileStatsItemDisplay | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'text': value.text,
		'band': ListProfileStatsItemDisplayBandToJSON(value.band),
	};
}
