import { exists } from '../../runtime.ts';
import { UpdateWorldRoomHolderGateResponseGate, UpdateWorldRoomHolderGateResponseGateFromJSON, UpdateWorldRoomHolderGateResponseGateToJSON } from './UpdateWorldRoomHolderGateResponseGate.ts';
export interface UpdateWorldRoomHolderGateResponse {
	gate?: UpdateWorldRoomHolderGateResponseGate | null;
}
export function UpdateWorldRoomHolderGateResponseFromJSON(json: any): UpdateWorldRoomHolderGateResponse {
	return UpdateWorldRoomHolderGateResponseFromJSONTyped(json, false);
}
export function UpdateWorldRoomHolderGateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldRoomHolderGateResponse {
	if (json == null) return json;
	return {
		'gate': !exists(json, 'gate') ? undefined : UpdateWorldRoomHolderGateResponseGateFromJSON(json['gate']),
	};
}
export function UpdateWorldRoomHolderGateResponseToJSON(value?: UpdateWorldRoomHolderGateResponse | null): any {
	if (value == null) return value;
	return {
		'gate': UpdateWorldRoomHolderGateResponseGateToJSON(value.gate),
	};
}
