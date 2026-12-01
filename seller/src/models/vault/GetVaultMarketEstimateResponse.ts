import { exists, mapValues } from '../../runtime.ts';
import {
  LowCentsHighCents,
  LowCentsHighCentsFromJSON,
  LowCentsHighCentsFromJSONTyped,
  LowCentsHighCentsToJSON,
} from '../common/LowCentsHighCents.ts';

export interface GetVaultMarketEstimateResponse {
  label: string;
  derived: boolean;
  /**
   * False: no number is shown, only `reason` (and `why`).
   */
  available: boolean;
  reason?: string | null;
  why?: string | null;
  method?: GetVaultMarketEstimateResponseMethodEnum;
  cents?: number | null;
  band68?: LowCentsHighCents | null;
  band95?: LowCentsHighCents | null;
  confidence?: GetVaultMarketEstimateResponseConfidenceEnum;
  fsd?: number | null;
  /**
   * Backtested trades behind the FSD, for this method, category and liquidity bucket.
   */
  backtestN: number;
  /**
   * Observations behind the estimate itself.
   */
  n: number;
  asOf: string;
  methodVersion: number;
  detail?: { [key: string]: any; } | null;
  bookKey: string;
  categorySlug?: string | null;
  liquidityBucket: string;
}

export enum GetVaultMarketEstimateResponseMethodEnum {
  OwnTrades = 'own_trades',
  IndexAdjusted = 'index_adjusted',
  GradeRatio = 'grade_ratio'
}/**
*/
export enum GetVaultMarketEstimateResponseConfidenceEnum {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low'
}

export function GetVaultMarketEstimateResponseFromJSON(json: any): GetVaultMarketEstimateResponse {
  return GetVaultMarketEstimateResponseFromJSONTyped(json, false);
}

export function GetVaultMarketEstimateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEstimateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'derived': json['derived'],
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'why': !exists(json, 'why') ? undefined : json['why'],
    'method': !exists(json, 'method') ? undefined : json['method'],
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'band68': !exists(json, 'band68') ? undefined : LowCentsHighCentsFromJSON(json['band68']),
    'band95': !exists(json, 'band95') ? undefined : LowCentsHighCentsFromJSON(json['band95']),
    'confidence': !exists(json, 'confidence') ? undefined : json['confidence'],
    'fsd': !exists(json, 'fsd') ? undefined : json['fsd'],
    'backtestN': json['backtestN'],
    'n': json['n'],
    'asOf': json['asOf'],
    'methodVersion': json['methodVersion'],
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
    'bookKey': json['bookKey'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'liquidityBucket': json['liquidityBucket'],
  };
}

export function GetVaultMarketEstimateResponseToJSON(value?: GetVaultMarketEstimateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'derived': value.derived,
    'available': value.available,
    'reason': value.reason,
    'why': value.why,
    'method': value.method,
    'cents': value.cents,
    'band68': LowCentsHighCentsToJSON(value.band68),
    'band95': LowCentsHighCentsToJSON(value.band95),
    'confidence': value.confidence,
    'fsd': value.fsd,
    'backtestN': value.backtestN,
    'n': value.n,
    'asOf': value.asOf,
    'methodVersion': value.methodVersion,
    'detail': value.detail,
    'bookKey': value.bookKey,
    'categorySlug': value.categorySlug,
    'liquidityBucket': value.liquidityBucket,
  };
}

