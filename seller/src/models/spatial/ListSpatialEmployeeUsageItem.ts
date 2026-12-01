export interface ListSpatialEmployeeUsageItem {
	sceneId: string;
	/** The room's name at read time. A display label, never a key. */
	sceneName?: string | null;
	/** Conversations STARTED in the window. */
	conversations: number;
	/** Of those, still open — measured but not yet billed. */
	openConversations: number;
	/** Server-measured engaged time across the ended conversations. */
	engagedMs: number;
	/** COSM cents actually charged. Zero for anything unsettled. */
	billedCents: number;
	/** Destroyed half, in COSM base units. A string: it is a bigint. */
	burnBaseUnits: string;
	/** Half that moved to the employee-tax pool, in base units. */
	poolBaseUnits: string;
	/** Settled but unpaid — the seller was short, or COSM is not live. */
	unpaidConversations: number;
}
export function ListSpatialEmployeeUsageItemFromJSON(json: any): ListSpatialEmployeeUsageItem {
	return ListSpatialEmployeeUsageItemFromJSONTyped(json, false);
}
export function ListSpatialEmployeeUsageItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialEmployeeUsageItem {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'sceneName': json['sceneName'] ?? undefined,
		'conversations': json['conversations'],
		'openConversations': json['openConversations'],
		'engagedMs': json['engagedMs'],
		'billedCents': json['billedCents'],
		'burnBaseUnits': json['burnBaseUnits'],
		'poolBaseUnits': json['poolBaseUnits'],
		'unpaidConversations': json['unpaidConversations'],
	};
}
export function ListSpatialEmployeeUsageItemToJSON(value?: ListSpatialEmployeeUsageItem | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'sceneName': value.sceneName,
		'conversations': value.conversations,
		'openConversations': value.openConversations,
		'engagedMs': value.engagedMs,
		'billedCents': value.billedCents,
		'burnBaseUnits': value.burnBaseUnits,
		'poolBaseUnits': value.poolBaseUnits,
		'unpaidConversations': value.unpaidConversations,
	};
}
