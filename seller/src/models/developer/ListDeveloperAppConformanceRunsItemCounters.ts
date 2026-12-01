export interface ListDeveloperAppConformanceRunsItemCounters {
	lastStatsAt?: string | null;
	frames: number;
	inputs: number;
	maxInputsPerSecond: number;
	lastInputSeq: number;
	snapshotsSent: number;
	snapshotsAcked: number;
	pings: number;
	maxPingsPerSecond: number;
	stats: number;
	chats: number;
}
export function ListDeveloperAppConformanceRunsItemCountersFromJSON(json: any): ListDeveloperAppConformanceRunsItemCounters {
	return ListDeveloperAppConformanceRunsItemCountersFromJSONTyped(json, false);
}
export function ListDeveloperAppConformanceRunsItemCountersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeveloperAppConformanceRunsItemCounters {
	if (json == null) return json;
	return {
		'lastStatsAt': json['lastStatsAt'] ?? undefined,
		'frames': json['frames'],
		'inputs': json['inputs'],
		'maxInputsPerSecond': json['maxInputsPerSecond'],
		'lastInputSeq': json['lastInputSeq'],
		'snapshotsSent': json['snapshotsSent'],
		'snapshotsAcked': json['snapshotsAcked'],
		'pings': json['pings'],
		'maxPingsPerSecond': json['maxPingsPerSecond'],
		'stats': json['stats'],
		'chats': json['chats'],
	};
}
export function ListDeveloperAppConformanceRunsItemCountersToJSON(value?: ListDeveloperAppConformanceRunsItemCounters | null): any {
	if (value == null) return value;
	return {
		'lastStatsAt': value.lastStatsAt,
		'frames': value.frames,
		'inputs': value.inputs,
		'maxInputsPerSecond': value.maxInputsPerSecond,
		'lastInputSeq': value.lastInputSeq,
		'snapshotsSent': value.snapshotsSent,
		'snapshotsAcked': value.snapshotsAcked,
		'pings': value.pings,
		'maxPingsPerSecond': value.maxPingsPerSecond,
		'stats': value.stats,
		'chats': value.chats,
	};
}
