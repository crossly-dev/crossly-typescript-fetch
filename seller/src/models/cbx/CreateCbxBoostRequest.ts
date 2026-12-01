import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxBoostRequest {
  name: string;
  boostedRateBps: number;
  budgetCents: number;
  startsAt: string;
  endsAt: string;
  targetKind?: CreateCbxBoostRequestTargetKindEnum;
  targetValue?: string;
}

export enum CreateCbxBoostRequestTargetKindEnum {
  All = 'all',
  Category = 'category',
  Sku = 'sku',
  Collection = 'collection'
}

export function CreateCbxBoostRequestFromJSON(json: any): CreateCbxBoostRequest {
  return CreateCbxBoostRequestFromJSONTyped(json, false);
}

export function CreateCbxBoostRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxBoostRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'boostedRateBps': json['boostedRateBps'],
    'budgetCents': json['budgetCents'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'targetKind': !exists(json, 'targetKind') ? undefined : json['targetKind'],
    'targetValue': !exists(json, 'targetValue') ? undefined : json['targetValue'],
  };
}

export function CreateCbxBoostRequestToJSON(value?: CreateCbxBoostRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'boostedRateBps': value.boostedRateBps,
    'budgetCents': value.budgetCents,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'targetKind': value.targetKind,
    'targetValue': value.targetValue,
  };
}

