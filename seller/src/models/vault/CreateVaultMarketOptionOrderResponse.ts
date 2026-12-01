import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketOptionOrderCancelResponse,
  CreateVaultMarketOptionOrderCancelResponseFromJSON,
  CreateVaultMarketOptionOrderCancelResponseFromJSONTyped,
  CreateVaultMarketOptionOrderCancelResponseToJSON,
} from './CreateVaultMarketOptionOrderCancelResponse.ts';

export interface CreateVaultMarketOptionOrderResponse {
  order: CreateVaultMarketOptionOrderCancelResponse;
  fills: any | null;
  duplicate: boolean;
  routedTo?: string;
}

export function CreateVaultMarketOptionOrderResponseFromJSON(json: any): CreateVaultMarketOptionOrderResponse {
  return CreateVaultMarketOptionOrderResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionOrderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'order': CreateVaultMarketOptionOrderCancelResponseFromJSON(json['order']),
    'fills': json['fills'],
    'duplicate': json['duplicate'],
    'routedTo': !exists(json, 'routedTo') ? undefined : json['routedTo'],
  };
}

export function CreateVaultMarketOptionOrderResponseToJSON(value?: CreateVaultMarketOptionOrderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'order': CreateVaultMarketOptionOrderCancelResponseToJSON(value.order),
    'fills': value.fills,
    'duplicate': value.duplicate,
    'routedTo': value.routedTo,
  };
}

