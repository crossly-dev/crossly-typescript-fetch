import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketMarkResponseImpliedFrom,
  GetVaultMarketMarkResponseImpliedFromFromJSON,
  GetVaultMarketMarkResponseImpliedFromFromJSONTyped,
  GetVaultMarketMarkResponseImpliedFromToJSON,
} from './GetVaultMarketMarkResponseImpliedFrom.ts';
import {
  GetVaultMarketMarkResponseRelated,
  GetVaultMarketMarkResponseRelatedFromJSON,
  GetVaultMarketMarkResponseRelatedFromJSONTyped,
  GetVaultMarketMarkResponseRelatedToJSON,
} from './GetVaultMarketMarkResponseRelated.ts';
import {
  LowCentsHighCents,
  LowCentsHighCentsFromJSON,
  LowCentsHighCentsFromJSONTyped,
  LowCentsHighCentsToJSON,
} from '../common/LowCentsHighCents.ts';

export interface GetVaultMarketMarkResponse {
  bookKey: string;
  cents?: number | null;
  quality: GetVaultMarketMarkResponseQualityEnum;
  confidenceBps?: number | null;
  band?: LowCentsHighCents | null;
  asOf?: string | null;
  source: string;
  seasoned: boolean;
  /**
   * Judged for margin (the strictest freshness): whether risk may act on this mark.
   */
  usableForRisk: boolean;
  ltvAllowed: boolean;
  impliedFrom?: GetVaultMarketMarkResponseImpliedFrom | null;
  methodVersion?: number | null;
  day?: string | null;
  /**
   * The learned relations this key can take an implied input from (vm_mark_ratios), best evidence first.
   */
  related: Array<GetVaultMarketMarkResponseRelated>;
}

export enum GetVaultMarketMarkResponseQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketMarkResponseFromJSON(json: any): GetVaultMarketMarkResponse {
  return GetVaultMarketMarkResponseFromJSONTyped(json, false);
}

export function GetVaultMarketMarkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'quality': json['quality'],
    'confidenceBps': !exists(json, 'confidenceBps') ? undefined : json['confidenceBps'],
    'band': !exists(json, 'band') ? undefined : LowCentsHighCentsFromJSON(json['band']),
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'source': json['source'],
    'seasoned': json['seasoned'],
    'usableForRisk': json['usableForRisk'],
    'ltvAllowed': json['ltvAllowed'],
    'impliedFrom': !exists(json, 'impliedFrom') ? undefined : GetVaultMarketMarkResponseImpliedFromFromJSON(json['impliedFrom']),
    'methodVersion': !exists(json, 'methodVersion') ? undefined : json['methodVersion'],
    'day': !exists(json, 'day') ? undefined : json['day'],
    'related': ((json['related'] as Array<any>).map(GetVaultMarketMarkResponseRelatedFromJSON)),
  };
}

export function GetVaultMarketMarkResponseToJSON(value?: GetVaultMarketMarkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'cents': value.cents,
    'quality': value.quality,
    'confidenceBps': value.confidenceBps,
    'band': LowCentsHighCentsToJSON(value.band),
    'asOf': value.asOf,
    'source': value.source,
    'seasoned': value.seasoned,
    'usableForRisk': value.usableForRisk,
    'ltvAllowed': value.ltvAllowed,
    'impliedFrom': GetVaultMarketMarkResponseImpliedFromToJSON(value.impliedFrom),
    'methodVersion': value.methodVersion,
    'day': value.day,
    'related': ((value.related as Array<any>).map(GetVaultMarketMarkResponseRelatedToJSON)),
  };
}

