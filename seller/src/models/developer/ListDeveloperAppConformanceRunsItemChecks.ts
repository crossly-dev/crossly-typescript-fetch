export interface ListDeveloperAppConformanceRunsItemChecks {
	at?: string | null;
	status: ListDeveloperAppConformanceRunsItemChecksStatusEnum;
	/** One sentence a developer can act on. */
	detail: string;
	id: ListDeveloperAppConformanceRunsItemChecksIdEnum;
}
export enum ListDeveloperAppConformanceRunsItemChecksStatusEnum {
	Pending = 'pending',
	Pass = 'pass',
	Fail = 'fail'
}/**
*/
export enum ListDeveloperAppConformanceRunsItemChecksIdEnum {
	Handshake = 'handshake',
	SnapshotAcks = 'snapshot_acks',
	InputRate = 'input_rate',
	InputSequence = 'input_sequence',
	PingRate = 'ping_rate',
	StatsRate = 'stats_rate',
	FrameLimits = 'frame_limits',
	ChatViaPlatform = 'chat_via_platform',
	ChatRateLimit = 'chat_rate_limit',
	ReportingUi = 'reporting_ui',
	JoinBackoff = 'join_backoff',
	PolicyFetch = 'policy_fetch',
	PolicyRespected = 'policy_respected'
}
export function ListDeveloperAppConformanceRunsItemChecksFromJSON(json: any): ListDeveloperAppConformanceRunsItemChecks {
	return ListDeveloperAppConformanceRunsItemChecksFromJSONTyped(json, false);
}
export function ListDeveloperAppConformanceRunsItemChecksFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeveloperAppConformanceRunsItemChecks {
	if (json == null) return json;
	return {
		'at': json['at'] ?? undefined,
		'status': json['status'],
		'detail': json['detail'],
		'id': json['id'],
	};
}
export function ListDeveloperAppConformanceRunsItemChecksToJSON(value?: ListDeveloperAppConformanceRunsItemChecks | null): any {
	if (value == null) return value;
	return {
		'at': value.at,
		'status': value.status,
		'detail': value.detail,
		'id': value.id,
	};
}
