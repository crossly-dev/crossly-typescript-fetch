import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketEntityHaltResponseView,
  CreateVaultMarketEntityHaltResponseViewFromJSON,
  CreateVaultMarketEntityHaltResponseViewFromJSONTyped,
  CreateVaultMarketEntityHaltResponseViewToJSON,
} from './CreateVaultMarketEntityHaltResponseView.ts';

export interface CreateVaultMarketEntityHaltResponse {
  haltId: string;
  cancelled: number;
  view: CreateVaultMarketEntityHaltResponseView;
}

export function CreateVaultMarketEntityHaltResponseFromJSON(json: any): CreateVaultMarketEntityHaltResponse {
  return CreateVaultMarketEntityHaltResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketEntityHaltResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityHaltResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'haltId': json['haltId'],
    'cancelled': json['cancelled'],
    'view': CreateVaultMarketEntityHaltResponseViewFromJSON(json['view']),
  };
}

export function CreateVaultMarketEntityHaltResponseToJSON(value?: CreateVaultMarketEntityHaltResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'haltId': value.haltId,
    'cancelled': value.cancelled,
    'view': CreateVaultMarketEntityHaltResponseViewToJSON(value.view),
  };
}

