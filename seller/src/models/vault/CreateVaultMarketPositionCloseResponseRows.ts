import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPositionCloseResponseRows {
  positionId: string;
  state: CreateVaultMarketPositionCloseResponseRowsStateEnum;
  matched: boolean;
}

export enum CreateVaultMarketPositionCloseResponseRowsStateEnum {
  Waiting = 'waiting',
  Refused = 'refused',
  Placed = 'placed'
}

export function CreateVaultMarketPositionCloseResponseRowsFromJSON(json: any): CreateVaultMarketPositionCloseResponseRows {
  return CreateVaultMarketPositionCloseResponseRowsFromJSONTyped(json, false);
}

export function CreateVaultMarketPositionCloseResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPositionCloseResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'positionId': json['positionId'],
    'state': json['state'],
    'matched': json['matched'],
  };
}

export function CreateVaultMarketPositionCloseResponseRowsToJSON(value?: CreateVaultMarketPositionCloseResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'positionId': value.positionId,
    'state': value.state,
    'matched': value.matched,
  };
}

