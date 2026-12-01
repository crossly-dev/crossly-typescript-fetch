import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexResponseLastClose,
  GetVaultMarketIndexResponseLastCloseFromJSON,
  GetVaultMarketIndexResponseLastCloseFromJSONTyped,
  GetVaultMarketIndexResponseLastCloseToJSON,
} from './GetVaultMarketIndexResponseLastClose.ts';

export interface ListVaultMarketIndexesItem {
  slug: string;
  name: string;
  description?: string | null;
  kind: ListVaultMarketIndexesItemKindEnum;
  weighting: ListVaultMarketIndexesItemWeightingEnum;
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

export enum ListVaultMarketIndexesItemKindEnum {
  Custom = 'custom',
  Brand = 'brand',
  Category = 'category',
  Segment = 'segment',
  Curated = 'curated',
  Composite = 'composite'
}/**
*/
export enum ListVaultMarketIndexesItemWeightingEnum {
  Mark = 'mark',
  Equal = 'equal',
  VaultCap = 'vault_cap',
  Turnover = 'turnover'
}

export function ListVaultMarketIndexesItemFromJSON(json: any): ListVaultMarketIndexesItem {
  return ListVaultMarketIndexesItemFromJSONTyped(json, false);
}

export function ListVaultMarketIndexesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function ListVaultMarketIndexesItemToJSON(value?: ListVaultMarketIndexesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

