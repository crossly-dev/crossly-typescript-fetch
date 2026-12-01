export interface CreateWorldStaffPostingRequestPay {
	rail: CreateWorldStaffPostingRequestPayRailEnum;
	basis: CreateWorldStaffPostingRequestPayBasisEnum;
	cents?: number | null;
	bps?: number;
}
export enum CreateWorldStaffPostingRequestPayRailEnum {
	Cash = 'cash',
	Cbx = 'cbx',
	Bucks = 'bucks'
}/**
*/
export enum CreateWorldStaffPostingRequestPayBasisEnum {
	Shift = 'shift',
	Hour = 'hour',
	Commission = 'commission'
}
export function CreateWorldStaffPostingRequestPayFromJSON(json: any): CreateWorldStaffPostingRequestPay {
	return CreateWorldStaffPostingRequestPayFromJSONTyped(json, false);
}
export function CreateWorldStaffPostingRequestPayFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingRequestPay {
	if (json == null) return json;
	return {
		'rail': json['rail'],
		'basis': json['basis'],
		'cents': json['cents'] ?? undefined,
		'bps': json['bps'] ?? undefined,
	};
}
export function CreateWorldStaffPostingRequestPayToJSON(value?: CreateWorldStaffPostingRequestPay | null): any {
	if (value == null) return value;
	return {
		'rail': value.rail,
		'basis': value.basis,
		'cents': value.cents,
		'bps': value.bps,
	};
}
