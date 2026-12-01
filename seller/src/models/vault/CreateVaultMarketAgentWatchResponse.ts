import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketAgentWatchesItem,
  ListVaultMarketAgentWatchesItemFromJSON,
  ListVaultMarketAgentWatchesItemFromJSONTyped,
  ListVaultMarketAgentWatchesItemToJSON,
} from './ListVaultMarketAgentWatchesItem.ts';

export interface CreateVaultMarketAgentWatchResponse {
  watch: ListVaultMarketAgentWatchesItem;
  currentCents?: number | null;
  alreadyPast: boolean;
}

export function CreateVaultMarketAgentWatchResponseFromJSON(json: any): CreateVaultMarketAgentWatchResponse {
  return CreateVaultMarketAgentWatchResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketAgentWatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAgentWatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'watch': ListVaultMarketAgentWatchesItemFromJSON(json['watch']),
    'currentCents': !exists(json, 'currentCents') ? undefined : json['currentCents'],
    'alreadyPast': json['alreadyPast'],
  };
}

export function CreateVaultMarketAgentWatchResponseToJSON(value?: CreateVaultMarketAgentWatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'watch': ListVaultMarketAgentWatchesItemToJSON(value.watch),
    'currentCents': value.currentCents,
    'alreadyPast': value.alreadyPast,
  };
}

