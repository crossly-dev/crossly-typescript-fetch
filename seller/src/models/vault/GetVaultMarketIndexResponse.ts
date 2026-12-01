import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexResponseHistory,
  GetVaultMarketIndexResponseHistoryFromJSON,
  GetVaultMarketIndexResponseHistoryFromJSONTyped,
  GetVaultMarketIndexResponseHistoryToJSON,
} from './GetVaultMarketIndexResponseHistory.ts';
import {
  GetVaultMarketIndexResponseLastClose,
  GetVaultMarketIndexResponseLastCloseFromJSON,
  GetVaultMarketIndexResponseLastCloseFromJSONTyped,
  GetVaultMarketIndexResponseLastCloseToJSON,
} from './GetVaultMarketIndexResponseLastClose.ts';
import {
  GetVaultMarketIndexResponseNow,
  GetVaultMarketIndexResponseNowFromJSON,
  GetVaultMarketIndexResponseNowFromJSONTyped,
  GetVaultMarketIndexResponseNowToJSON,
} from './GetVaultMarketIndexResponseNow.ts';

export interface GetVaultMarketIndexResponse {
  history: Array<GetVaultMarketIndexResponseHistory>;
  now: GetVaultMarketIndexResponseNow;
  slug: string;
  name: string;
  description?: string | null;
  kind: GetVaultMarketIndexResponseKindEnum;
  weighting: GetVaultMarketIndexResponseWeightingEnum;
  label: string;
  baseValue: number;
  isPublic: boolean;
  mine: boolean;
  keys: number;
  keysPriced: number;
  value?: number | null;
  changeBps?: number | null;
  notice?: string | null;
  lastClose?: GetVaultMarketIndexResponseLastClose | null;
  methodVersion: string;
  inceptionDay?: string | null;
  rebalancedAt?: string | null;
  halted: boolean;
  retiredAt?: string | null;
}

export enum GetVaultMarketIndexResponseKindEnum {
  Custom = 'custom',
  Brand = 'brand',
  Category = 'category',
  Segment = 'segment',
  Curated = 'curated',
  Composite = 'composite'
}/**
*/
export enum GetVaultMarketIndexResponseWeightingEnum {
  Mark = 'mark',
  Equal = 'equal',
  VaultCap = 'vault_cap',
  Turnover = 'turnover'
}

export function GetVaultMarketIndexResponseFromJSON(json: any): GetVaultMarketIndexResponse {
  return GetVaultMarketIndexResponseFromJSONTyped(json, false);
}

export function GetVaultMarketIndexResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'history': ((json['history'] as Array<any>).map(GetVaultMarketIndexResponseHistoryFromJSON)),
    'now': GetVaultMarketIndexResponseNowFromJSON(json['now']),
    'slug': json['slug'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'kind': json['kind'],
    'weighting': json['weighting'],
    'label': json['label'],
    'baseValue': json['baseValue'],
    'isPublic': json['isPublic'],
    'mine': json['mine'],
    'keys': json['keys'],
    'keysPriced': json['keysPriced'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
    'notice': !exists(json, 'notice') ? undefined : json['notice'],
    'lastClose': !exists(json, 'lastClose') ? undefined : GetVaultMarketIndexResponseLastCloseFromJSON(json['lastClose']),
    'methodVersion': json['methodVersion'],
    'inceptionDay': !exists(json, 'inceptionDay') ? undefined : json['inceptionDay'],
    'rebalancedAt': !exists(json, 'rebalancedAt') ? undefined : json['rebalancedAt'],
    'halted': json['halted'],
    'retiredAt': !exists(json, 'retiredAt') ? undefined : json['retiredAt'],
  };
}

export function GetVaultMarketIndexResponseToJSON(value?: GetVaultMarketIndexResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'history': ((value.history as Array<any>).map(GetVaultMarketIndexResponseHistoryToJSON)),
    'now': GetVaultMarketIndexResponseNowToJSON(value.now),
    'slug': value.slug,
    'name': value.name,
    'description': value.description,
    'kind': value.kind,
    'weighting': value.weighting,
    'label': value.label,
    'baseValue': value.baseValue,
    'isPublic': value.isPublic,
    'mine': value.mine,
    'keys': value.keys,
    'keysPriced': value.keysPriced,
    'value': value.value,
    'changeBps': value.changeBps,
    'notice': value.notice,
    'lastClose': GetVaultMarketIndexResponseLastCloseToJSON(value.lastClose),
    'methodVersion': value.methodVersion,
    'inceptionDay': value.inceptionDay,
    'rebalancedAt': value.rebalancedAt,
    'halted': value.halted,
    'retiredAt': value.retiredAt,
  };
}

