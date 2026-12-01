import { MakerTaker, MakerTakerFromJSON, MakerTakerToJSON } from '../common/MakerTaker.ts';
export interface GetVaultMarketFeeScheduleResponseSchedule {
	retail: MakerTaker;
	volume: MakerTaker;
	lp: MakerTaker;
	dmm: MakerTaker;
}
export function GetVaultMarketFeeScheduleResponseScheduleFromJSON(json: any): GetVaultMarketFeeScheduleResponseSchedule {
	return GetVaultMarketFeeScheduleResponseScheduleFromJSONTyped(json, false);
}
export function GetVaultMarketFeeScheduleResponseScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFeeScheduleResponseSchedule {
	if (json == null) return json;
	return {
		'retail': MakerTakerFromJSON(json['retail']),
		'volume': MakerTakerFromJSON(json['volume']),
		'lp': MakerTakerFromJSON(json['lp']),
		'dmm': MakerTakerFromJSON(json['dmm']),
	};
}
export function GetVaultMarketFeeScheduleResponseScheduleToJSON(value?: GetVaultMarketFeeScheduleResponseSchedule | null): any {
	if (value == null) return value;
	return {
		'retail': MakerTakerToJSON(value.retail),
		'volume': MakerTakerToJSON(value.volume),
		'lp': MakerTakerToJSON(value.lp),
		'dmm': MakerTakerToJSON(value.dmm),
	};
}
