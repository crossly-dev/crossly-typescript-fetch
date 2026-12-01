export interface GetOrderEvidenceResponseDataCaptures {
	id: string;
	kind: string;
	status: string;
	verdict?: string | null;
	videoUrl?: string | null;
	durationMs?: number | null;
	createdAt: Date;
}
export function GetOrderEvidenceResponseDataCapturesFromJSON(json: any): GetOrderEvidenceResponseDataCaptures {
	return GetOrderEvidenceResponseDataCapturesFromJSONTyped(json, false);
}
export function GetOrderEvidenceResponseDataCapturesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataCaptures {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'status': json['status'],
		'verdict': json['verdict'] ?? undefined,
		'videoUrl': json['videoUrl'] ?? undefined,
		'durationMs': json['durationMs'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function GetOrderEvidenceResponseDataCapturesToJSON(value?: GetOrderEvidenceResponseDataCaptures | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'status': value.status,
		'verdict': value.verdict,
		'videoUrl': value.videoUrl,
		'durationMs': value.durationMs,
		'createdAt': (value.createdAt.toISOString()),
	};
}
