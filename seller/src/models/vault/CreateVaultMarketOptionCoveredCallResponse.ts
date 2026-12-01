import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketOptionOrderCancelResponse,
  CreateVaultMarketOptionOrderCancelResponseFromJSON,
  CreateVaultMarketOptionOrderCancelResponseFromJSONTyped,
  CreateVaultMarketOptionOrderCancelResponseToJSON,
} from './CreateVaultMarketOptionOrderCancelResponse.ts';

export interface CreateVaultMarketOptionCoveredCallResponse {
  order: CreateVaultMarketOptionOrderCancelResponse;
  fills: any | null;
  duplicate: boolean;
  routedTo?: string;
}

export function CreateVaultMarketOptionCoveredCallResponseFromJSON(json: any): CreateVaultMarketOptionCoveredCallResponse {
  return CreateVaultMarketOptionCoveredCallResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionCoveredCallResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionCoveredCallResponse {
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

export function CreateVaultMarketOptionCoveredCallResponseToJSON(value?: CreateVaultMarketOptionCoveredCallResponse | null): any {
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

