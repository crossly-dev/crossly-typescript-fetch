import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketBlockRequestOrder,
  CreateVaultMarketBlockRequestOrderFromJSON,
  CreateVaultMarketBlockRequestOrderFromJSONTyped,
  CreateVaultMarketBlockRequestOrderToJSON,
} from './CreateVaultMarketBlockRequestOrder.ts';
import {
  CreateVaultMarketBlockRequestPlan,
  CreateVaultMarketBlockRequestPlanFromJSON,
  CreateVaultMarketBlockRequestPlanFromJSONTyped,
  CreateVaultMarketBlockRequestPlanToJSON,
} from './CreateVaultMarketBlockRequestPlan.ts';

export interface CreateVaultMarketBlockRequest {
  entityId: string;
  order: CreateVaultMarketBlockRequestOrder;
  plan: Array<CreateVaultMarketBlockRequestPlan>;
  note?: string | null;
}

export function CreateVaultMarketBlockRequestFromJSON(json: any): CreateVaultMarketBlockRequest {
  return CreateVaultMarketBlockRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketBlockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketBlockRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entityId': json['entityId'],
    'order': CreateVaultMarketBlockRequestOrderFromJSON(json['order']),
    'plan': ((json['plan'] as Array<any>).map(CreateVaultMarketBlockRequestPlanFromJSON)),
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateVaultMarketBlockRequestToJSON(value?: CreateVaultMarketBlockRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entityId': value.entityId,
    'order': CreateVaultMarketBlockRequestOrderToJSON(value.order),
    'plan': ((value.plan as Array<any>).map(CreateVaultMarketBlockRequestPlanToJSON)),
    'note': value.note,
  };
}

