export interface GetVaultMarketOracleBySlugResponse {
	message?: string | null;
	signature?: string | null;
	publishTime: string;
	ageSec: number;
	fresh: boolean;
	id: string;
	indexSlug: string;
	network: string;
	feedId: string;
	status: GetVaultMarketOracleBySlugResponseStatusEnum;
	reason?: string | null;
	reasonText?: string | null;
	level?: number | null;
	price?: string | null;
	conf?: string | null;
	exponent: number;
	confidenceBps?: number | null;
	stalenessSec?: number | null;
	coverageBps?: number | null;
	keys?: number | null;
	basis?: string | null;
	publishTimeUs?: number | null;
	signer?: string | null;
	httpStatus?: number | null;
	error?: string | null;
	at: string;
	feed: string;
	version: string;
	label: string;
}
export enum GetVaultMarketOracleBySlugResponseStatusEnum {
	Skipped = 'skipped',
	Published = 'published',
	Failed = 'failed'
}
export function GetVaultMarketOracleBySlugResponseFromJSON(json: any): GetVaultMarketOracleBySlugResponse {
	return GetVaultMarketOracleBySlugResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOracleBySlugResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOracleBySlugResponse {
	if (json == null) return json;
	return {
		'message': json['message'] ?? undefined,
		'signature': json['signature'] ?? undefined,
		'publishTime': json['publishTime'],
		'ageSec': json['ageSec'],
		'fresh': json['fresh'],
		'id': json['id'],
		'indexSlug': json['indexSlug'],
		'network': json['network'],
		'feedId': json['feedId'],
		'status': json['status'],
		'reason': json['reason'] ?? undefined,
		'reasonText': json['reasonText'] ?? undefined,
		'level': json['level'] ?? undefined,
		'price': json['price'] ?? undefined,
		'conf': json['conf'] ?? undefined,
		'exponent': json['exponent'],
		'confidenceBps': json['confidenceBps'] ?? undefined,
		'stalenessSec': json['stalenessSec'] ?? undefined,
		'coverageBps': json['coverageBps'] ?? undefined,
		'keys': json['keys'] ?? undefined,
		'basis': json['basis'] ?? undefined,
		'publishTimeUs': json['publishTimeUs'] ?? undefined,
		'signer': json['signer'] ?? undefined,
		'httpStatus': json['httpStatus'] ?? undefined,
		'error': json['error'] ?? undefined,
		'at': json['at'],
		'feed': json['feed'],
		'version': json['version'],
		'label': json['label'],
	};
}
export function GetVaultMarketOracleBySlugResponseToJSON(value?: GetVaultMarketOracleBySlugResponse | null): any {
	if (value == null) return value;
	return {
		'message': value.message,
		'signature': value.signature,
		'publishTime': value.publishTime,
		'ageSec': value.ageSec,
		'fresh': value.fresh,
		'id': value.id,
		'indexSlug': value.indexSlug,
		'network': value.network,
		'feedId': value.feedId,
		'status': value.status,
		'reason': value.reason,
		'reasonText': value.reasonText,
		'level': value.level,
		'price': value.price,
		'conf': value.conf,
		'exponent': value.exponent,
		'confidenceBps': value.confidenceBps,
		'stalenessSec': value.stalenessSec,
		'coverageBps': value.coverageBps,
		'keys': value.keys,
		'basis': value.basis,
		'publishTimeUs': value.publishTimeUs,
		'signer': value.signer,
		'httpStatus': value.httpStatus,
		'error': value.error,
		'at': value.at,
		'feed': value.feed,
		'version': value.version,
		'label': value.label,
	};
}
