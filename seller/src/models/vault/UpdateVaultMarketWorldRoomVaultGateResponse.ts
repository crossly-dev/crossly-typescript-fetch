import { exists } from '../../runtime.ts';
import { UpdateVaultMarketWorldRoomVaultGateResponseGate, UpdateVaultMarketWorldRoomVaultGateResponseGateFromJSON, UpdateVaultMarketWorldRoomVaultGateResponseGateToJSON } from './UpdateVaultMarketWorldRoomVaultGateResponseGate.ts';
export interface UpdateVaultMarketWorldRoomVaultGateResponse {
	gate?: UpdateVaultMarketWorldRoomVaultGateResponseGate | null;
}
export function UpdateVaultMarketWorldRoomVaultGateResponseFromJSON(json: any): UpdateVaultMarketWorldRoomVaultGateResponse {
	return UpdateVaultMarketWorldRoomVaultGateResponseFromJSONTyped(json, false);
}
export function UpdateVaultMarketWorldRoomVaultGateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketWorldRoomVaultGateResponse {
	if (json == null) return json;
	return {
		'gate': !exists(json, 'gate') ? undefined : UpdateVaultMarketWorldRoomVaultGateResponseGateFromJSON(json['gate']),
	};
}
export function UpdateVaultMarketWorldRoomVaultGateResponseToJSON(value?: UpdateVaultMarketWorldRoomVaultGateResponse | null): any {
	if (value == null) return value;
	return {
		'gate': UpdateVaultMarketWorldRoomVaultGateResponseGateToJSON(value.gate),
	};
}
