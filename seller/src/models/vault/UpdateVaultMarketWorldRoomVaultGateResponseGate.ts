import { exists } from '../../runtime.ts';
import { UpdateVaultMarketWorldRoomVaultGateResponseGateScope, UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSON, UpdateVaultMarketWorldRoomVaultGateResponseGateScopeToJSON } from './UpdateVaultMarketWorldRoomVaultGateResponseGateScope.ts';
export interface UpdateVaultMarketWorldRoomVaultGateResponseGate {
	minValueCents?: number | null;
	minUnits?: number | null;
	/** 'any': either threshold opens the door (like the lounge); 'all': both are needed. Only matters when both are set. */
	mode: UpdateVaultMarketWorldRoomVaultGateResponseGateModeEnum;
	scope?: UpdateVaultMarketWorldRoomVaultGateResponseGateScope | null;
}
export enum UpdateVaultMarketWorldRoomVaultGateResponseGateModeEnum {
	All = 'all',
	Any = 'any'
}
export function UpdateVaultMarketWorldRoomVaultGateResponseGateFromJSON(json: any): UpdateVaultMarketWorldRoomVaultGateResponseGate {
	return UpdateVaultMarketWorldRoomVaultGateResponseGateFromJSONTyped(json, false);
}
export function UpdateVaultMarketWorldRoomVaultGateResponseGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketWorldRoomVaultGateResponseGate {
	if (json == null) return json;
	return {
		'minValueCents': json['minValueCents'] ?? undefined,
		'minUnits': json['minUnits'] ?? undefined,
		'mode': json['mode'],
		'scope': !exists(json, 'scope') ? undefined : UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSON(json['scope']),
	};
}
export function UpdateVaultMarketWorldRoomVaultGateResponseGateToJSON(value?: UpdateVaultMarketWorldRoomVaultGateResponseGate | null): any {
	if (value == null) return value;
	return {
		'minValueCents': value.minValueCents,
		'minUnits': value.minUnits,
		'mode': value.mode,
		'scope': UpdateVaultMarketWorldRoomVaultGateResponseGateScopeToJSON(value.scope),
	};
}
