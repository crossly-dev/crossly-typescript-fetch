export interface GetOrderEvidenceResponseDataPackingClips {
	index: number;
	captureId: string;
	verdict?: GetOrderEvidenceResponseDataPackingClipsVerdictEnum;
	durationMs?: number | null;
	fileBinding?: string | null;
	videoUrl?: string | null;
}
export enum GetOrderEvidenceResponseDataPackingClipsVerdictEnum {
	Partial = 'partial',
	Attested = 'attested',
	Unusable = 'unusable'
}
export function GetOrderEvidenceResponseDataPackingClipsFromJSON(json: any): GetOrderEvidenceResponseDataPackingClips {
	return GetOrderEvidenceResponseDataPackingClipsFromJSONTyped(json, false);
}
export function GetOrderEvidenceResponseDataPackingClipsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataPackingClips {
	if (json == null) return json;
	return {
		'index': json['index'],
		'captureId': json['captureId'],
		'verdict': json['verdict'] ?? undefined,
		'durationMs': json['durationMs'] ?? undefined,
		'fileBinding': json['fileBinding'] ?? undefined,
		'videoUrl': json['videoUrl'] ?? undefined,
	};
}
export function GetOrderEvidenceResponseDataPackingClipsToJSON(value?: GetOrderEvidenceResponseDataPackingClips | null): any {
	if (value == null) return value;
	return {
		'index': value.index,
		'captureId': value.captureId,
		'verdict': value.verdict,
		'durationMs': value.durationMs,
		'fileBinding': value.fileBinding,
		'videoUrl': value.videoUrl,
	};
}
