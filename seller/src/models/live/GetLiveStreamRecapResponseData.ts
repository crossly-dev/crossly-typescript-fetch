export interface GetLiveStreamRecapResponseData {
	streamId: string;
	title: string;
	status: string;
	startedAt?: string | null;
	endedAt?: string | null;
	durationSeconds: number;
	peakViewers: number;
	itemsSold: number;
	grossCents: number;
	tipsCents: number;
	tipsCount: number;
	chatMessages: number;
	auctionsRun: number;
	lineupCount: number;
	replayUrl?: string | null;
}
export function GetLiveStreamRecapResponseDataFromJSON(json: any): GetLiveStreamRecapResponseData {
	return GetLiveStreamRecapResponseDataFromJSONTyped(json, false);
}
export function GetLiveStreamRecapResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamRecapResponseData {
	if (json == null) return json;
	return {
		'streamId': json['streamId'],
		'title': json['title'],
		'status': json['status'],
		'startedAt': json['startedAt'] ?? undefined,
		'endedAt': json['endedAt'] ?? undefined,
		'durationSeconds': json['durationSeconds'],
		'peakViewers': json['peakViewers'],
		'itemsSold': json['itemsSold'],
		'grossCents': json['grossCents'],
		'tipsCents': json['tipsCents'],
		'tipsCount': json['tipsCount'],
		'chatMessages': json['chatMessages'],
		'auctionsRun': json['auctionsRun'],
		'lineupCount': json['lineupCount'],
		'replayUrl': json['replayUrl'] ?? undefined,
	};
}
export function GetLiveStreamRecapResponseDataToJSON(value?: GetLiveStreamRecapResponseData | null): any {
	if (value == null) return value;
	return {
		'streamId': value.streamId,
		'title': value.title,
		'status': value.status,
		'startedAt': value.startedAt,
		'endedAt': value.endedAt,
		'durationSeconds': value.durationSeconds,
		'peakViewers': value.peakViewers,
		'itemsSold': value.itemsSold,
		'grossCents': value.grossCents,
		'tipsCents': value.tipsCents,
		'tipsCount': value.tipsCount,
		'chatMessages': value.chatMessages,
		'auctionsRun': value.auctionsRun,
		'lineupCount': value.lineupCount,
		'replayUrl': value.replayUrl,
	};
}
