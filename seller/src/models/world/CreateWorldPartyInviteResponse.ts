import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketGiftResponse,
  CreateVaultMarketGiftResponseFromJSON,
  CreateVaultMarketGiftResponseFromJSONTyped,
  CreateVaultMarketGiftResponseToJSON,
} from '../vault/CreateVaultMarketGiftResponse.ts';

export interface CreateWorldPartyInviteResponse {
  data: CreateVaultMarketGiftResponse;
}

export function CreateWorldPartyInviteResponseFromJSON(json: any): CreateWorldPartyInviteResponse {
  return CreateWorldPartyInviteResponseFromJSONTyped(json, false);
}

export function CreateWorldPartyInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateVaultMarketGiftResponseFromJSON(json['data']),
  };
}

export function CreateWorldPartyInviteResponseToJSON(value?: CreateWorldPartyInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateVaultMarketGiftResponseToJSON(value.data),
  };
}

