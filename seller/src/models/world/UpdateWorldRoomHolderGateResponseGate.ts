export interface UpdateWorldRoomHolderGateResponseGate {
	chain: string;
	contract: string;
	name?: string | null;
}
export function UpdateWorldRoomHolderGateResponseGateFromJSON(json: any): UpdateWorldRoomHolderGateResponseGate {
	return UpdateWorldRoomHolderGateResponseGateFromJSONTyped(json, false);
}
export function UpdateWorldRoomHolderGateResponseGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldRoomHolderGateResponseGate {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'name': json['name'] ?? undefined,
	};
}
export function UpdateWorldRoomHolderGateResponseGateToJSON(value?: UpdateWorldRoomHolderGateResponseGate | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'name': value.name,
	};
}
