export interface WorldStaffPostingResponseDataPay {
	rail: WorldStaffPostingResponseDataPayRailEnum;
	basis: WorldStaffPostingResponseDataPayBasisEnum;
	/** hour / shift: whole cents. */
	cents?: number | null;
	/** commission: basis points of the attributed sales (100 = 1%). */
	bps?: number | null;
}
export enum WorldStaffPostingResponseDataPayRailEnum {
	Cash = 'cash',
	Cbx = 'cbx',
	Bucks = 'bucks'
}/**
*/
export enum WorldStaffPostingResponseDataPayBasisEnum {
	Shift = 'shift',
	Hour = 'hour',
	Commission = 'commission'
}
export function WorldStaffPostingResponseDataPayFromJSON(json: any): WorldStaffPostingResponseDataPay {
	return WorldStaffPostingResponseDataPayFromJSONTyped(json, false);
}
export function WorldStaffPostingResponseDataPayFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataPay {
	if (json == null) return json;
	return {
		'rail': json['rail'],
		'basis': json['basis'],
		'cents': json['cents'] ?? undefined,
		'bps': json['bps'] ?? undefined,
	};
}
export function WorldStaffPostingResponseDataPayToJSON(value?: WorldStaffPostingResponseDataPay | null): any {
	if (value == null) return value;
	return {
		'rail': value.rail,
		'basis': value.basis,
		'cents': value.cents,
		'bps': value.bps,
	};
}
