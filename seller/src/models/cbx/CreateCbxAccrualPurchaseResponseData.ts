import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxAccrualPurchaseResponseData {
  accrualId?: string | null;
  duplicate: boolean;
  cents: number;
  rateBps?: number | null;
  source?: CreateCbxAccrualPurchaseResponseDataSourceEnum;
  maturesAt?: string | null;
  boostBudgetExhausted: boolean;
}

export enum CreateCbxAccrualPurchaseResponseDataSourceEnum {
  Boost = 'boost',
  Tier = 'tier',
  Base = 'base'
}

export function CreateCbxAccrualPurchaseResponseDataFromJSON(json: any): CreateCbxAccrualPurchaseResponseData {
  return CreateCbxAccrualPurchaseResponseDataFromJSONTyped(json, false);
}

export function CreateCbxAccrualPurchaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualPurchaseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accrualId': !exists(json, 'accrualId') ? undefined : json['accrualId'],
    'duplicate': json['duplicate'],
    'cents': json['cents'],
    'rateBps': !exists(json, 'rateBps') ? undefined : json['rateBps'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'maturesAt': !exists(json, 'maturesAt') ? undefined : json['maturesAt'],
    'boostBudgetExhausted': json['boostBudgetExhausted'],
  };
}

export function CreateCbxAccrualPurchaseResponseDataToJSON(value?: CreateCbxAccrualPurchaseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accrualId': value.accrualId,
    'duplicate': value.duplicate,
    'cents': value.cents,
    'rateBps': value.rateBps,
    'source': value.source,
    'maturesAt': value.maturesAt,
    'boostBudgetExhausted': value.boostBudgetExhausted,
  };
}

