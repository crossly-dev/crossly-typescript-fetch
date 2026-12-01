import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'message': !exists(json, 'message') ? undefined : json['message'],
    'signature': !exists(json, 'signature') ? undefined : json['signature'],
    'publishTime': json['publishTime'],
    'ageSec': json['ageSec'],
    'fresh': json['fresh'],
    'id': json['id'],
    'indexSlug': json['indexSlug'],
    'network': json['network'],
    'feedId': json['feedId'],
    'status': json['status'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'reasonText': !exists(json, 'reasonText') ? undefined : json['reasonText'],
    'level': !exists(json, 'level') ? undefined : json['level'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'conf': !exists(json, 'conf') ? undefined : json['conf'],
    'exponent': json['exponent'],
    'confidenceBps': !exists(json, 'confidenceBps') ? undefined : json['confidenceBps'],
    'stalenessSec': !exists(json, 'stalenessSec') ? undefined : json['stalenessSec'],
    'coverageBps': !exists(json, 'coverageBps') ? undefined : json['coverageBps'],
    'keys': !exists(json, 'keys') ? undefined : json['keys'],
    'basis': !exists(json, 'basis') ? undefined : json['basis'],
    'publishTimeUs': !exists(json, 'publishTimeUs') ? undefined : json['publishTimeUs'],
    'signer': !exists(json, 'signer') ? undefined : json['signer'],
    'httpStatus': !exists(json, 'httpStatus') ? undefined : json['httpStatus'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'at': json['at'],
    'feed': json['feed'],
    'version': json['version'],
    'label': json['label'],
  };
}

export function GetVaultMarketOracleBySlugResponseToJSON(value?: GetVaultMarketOracleBySlugResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

