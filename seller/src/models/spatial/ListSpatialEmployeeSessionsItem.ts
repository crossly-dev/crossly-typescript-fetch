export interface ListSpatialEmployeeSessionsItem {
	id: string;
	sceneId: string;
	startedAt: string;
	endedAt?: string | null;
	/** 'disengaged' | 'idle' | 'max_duration' | 'superseded', or null. */
	endReason?: string | null;
	/** How many things the employee reacted to. Never billed on. */
	engagements: number;
	/** Server-measured. Null while the conversation is still running. */
	engagedMs?: number | null;
	billedCents: number;
	burnBaseUnits: string;
	poolBaseUnits: string;
	settledAt?: string | null;
	unpaidReason?: string | null;
}
export function ListSpatialEmployeeSessionsItemFromJSON(json: any): ListSpatialEmployeeSessionsItem {
	return ListSpatialEmployeeSessionsItemFromJSONTyped(json, false);
}
export function ListSpatialEmployeeSessionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialEmployeeSessionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'sceneId': json['sceneId'],
		'startedAt': json['startedAt'],
		'endedAt': json['endedAt'] ?? undefined,
		'endReason': json['endReason'] ?? undefined,
		'engagements': json['engagements'],
		'engagedMs': json['engagedMs'] ?? undefined,
		'billedCents': json['billedCents'],
		'burnBaseUnits': json['burnBaseUnits'],
		'poolBaseUnits': json['poolBaseUnits'],
		'settledAt': json['settledAt'] ?? undefined,
		'unpaidReason': json['unpaidReason'] ?? undefined,
	};
}
export function ListSpatialEmployeeSessionsItemToJSON(value?: ListSpatialEmployeeSessionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'sceneId': value.sceneId,
		'startedAt': value.startedAt,
		'endedAt': value.endedAt,
		'endReason': value.endReason,
		'engagements': value.engagements,
		'engagedMs': value.engagedMs,
		'billedCents': value.billedCents,
		'burnBaseUnits': value.burnBaseUnits,
		'poolBaseUnits': value.poolBaseUnits,
		'settledAt': value.settledAt,
		'unpaidReason': value.unpaidReason,
	};
}
